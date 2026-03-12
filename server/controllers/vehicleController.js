const mongoose = require("mongoose");
const Vehicle = require("../models/Vehicle");
const { getBucket } = require("../utils/gridfs");

// ---------- helpers ----------
const toObjectId = (id) => {
  if (!id) return null;

  // Already an ObjectId
  if (id instanceof mongoose.Types.ObjectId) return id;

  // Convert string -> ObjectId safely
  if (!mongoose.Types.ObjectId.isValid(String(id))) return null;

  return new mongoose.Types.ObjectId(String(id));
};

const uploadToGridFS = async (file) => {
  const bucket = getBucket();
  if (!bucket) {
    const err = new Error("GridFS bucket not initialized");
    err.status = 500;
    throw err;
  }

  const uploadStream = bucket.openUploadStream(file.originalname, {
    contentType: file.mimetype,
    metadata: { type: "vehicle-image" },
  });

  uploadStream.end(file.buffer);

  await new Promise((resolve, reject) => {
    uploadStream.on("finish", resolve);
    uploadStream.on("error", reject);
  });

  return {
    fileId: uploadStream.id, // ObjectId from mongoose driver (safe)
    mimeType: file.mimetype,
  };
};

const deleteFromGridFS = async (fileId) => {
  const bucket = getBucket();
  if (!bucket) return;

  const oid = toObjectId(fileId);
  if (!oid) return;

  try {
    await bucket.delete(oid);
  } catch (_) {
    // ignore if missing
  }
};

// ---------- controllers ----------

// GET /api/vehicles
const getVehicles = async (req, res, next) => {
  try {
    const { search, transmission, fuelType, seats, minPrice, maxPrice, sort } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
        { model: { $regex: search, $options: "i" } },
      ];
    }

    if (transmission && transmission !== "All") query.transmission = transmission;
    if (fuelType && fuelType !== "All") query.fuelType = fuelType;

    if (seats) query.seats = { $gte: parseInt(seats, 10) };

    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = parseFloat(minPrice);
      if (maxPrice) query.pricePerDay.$lte = parseFloat(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price-asc") sortOption = { pricePerDay: 1 };
    if (sort === "price-desc") sortOption = { pricePerDay: -1 };

    const vehicles = await Vehicle.find(query).sort(sortOption);

    res.json({ success: true, data: vehicles });
  } catch (err) {
    next(err);
  }
};

// GET /api/vehicles/:id
const getVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }
    res.json({ success: true, data: vehicle });
  } catch (err) {
    next(err);
  }
};

// POST /api/vehicles  (Admin)
const createVehicle = async (req, res, next) => {
  try {
    const vehicleData = req.validatedData;

    let imageFileId = null;
    let imageMimeType = null;

    if (req.file) {
      const uploaded = await uploadToGridFS(req.file);
      imageFileId = uploaded.fileId;
      imageMimeType = uploaded.mimeType;
    }

    const vehicle = await Vehicle.create({
      ...vehicleData,
      imageFileId,
      imageMimeType,
    });

    res.status(201).json({ success: true, data: vehicle });
  } catch (err) {
    next(err);
  }
};

// GET /api/vehicles/:id/image  (Public)
const getVehicleImage = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle || !vehicle.imageFileId) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    const bucket = getBucket();
    if (!bucket) {
      return res.status(500).json({ success: false, message: "GridFS bucket not initialized" });
    }

    const oid = toObjectId(vehicle.imageFileId);
    if (!oid) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    res.set("Content-Type", vehicle.imageMimeType || "application/octet-stream");

    const downloadStream = bucket.openDownloadStream(oid);

    downloadStream.on("error", () => {
      if (!res.headersSent) res.sendStatus(404);
    });

    downloadStream.pipe(res);
  } catch (err) {
    next(err);
  }
};

// PUT /api/vehicles/:id  (Admin)
const updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    const data = { ...req.validatedData };

    if (req.file) {
      const uploaded = await uploadToGridFS(req.file);

      // delete old best-effort
      await deleteFromGridFS(vehicle.imageFileId);

      data.imageFileId = uploaded.fileId;
      data.imageMimeType = uploaded.mimeType;
    }

    const updated = await Vehicle.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/vehicles/:id (Admin)
const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    await deleteFromGridFS(vehicle.imageFileId);
    await Vehicle.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Vehicle deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getVehicleImage,
};
