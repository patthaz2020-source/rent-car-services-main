const mongoose = require('mongoose');
const Service = require('../models/Service');
const { getBucket } = require('../utils/gridfs');

// Helper: convert to ObjectId
const toObjectId = (id) => {
  if (!id) return null;
  if (id instanceof mongoose.Types.ObjectId) return id;
  if (!mongoose.Types.ObjectId.isValid(String(id))) return null;
  return new mongoose.Types.ObjectId(String(id));
};

const uploadToGridFS = async (file) => {
  const bucket = getBucket();
  if (!bucket) {
    const err = new Error('GridFS bucket not initialized');
    err.status = 500;
    throw err;
  }

  const uploadStream = bucket.openUploadStream(file.originalname, {
    contentType: file.mimetype,
    metadata: { type: 'service-image' },
  });

  uploadStream.end(file.buffer);

  await new Promise((resolve, reject) => {
    uploadStream.on('finish', resolve);
    uploadStream.on('error', reject);
  });

  return {
    fileId: uploadStream.id,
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
    // ignore missing
  }
};

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
const getService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/services/:id/image  (Public)
const getServiceImage = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service || !service.imageFileId) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    const bucket = getBucket();
    if (!bucket) {
      return res.status(500).json({ success: false, message: 'GridFS bucket not initialized' });
    }

    const oid = toObjectId(service.imageFileId);
    if (!oid) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    res.set('Content-Type', service.imageMimeType || 'application/octet-stream');

    const downloadStream = bucket.openDownloadStream(oid);

    downloadStream.on('error', () => {
      if (!res.headersSent) res.sendStatus(404);
    });

    downloadStream.pipe(res);
  } catch (err) {
    next(err);
  }
};

// @desc    Create service
// @route   POST /api/services
// @access  Admin
const createService = async (req, res, next) => {
  try {
    const serviceData = req.validatedData || req.body;

    let imageFileId = null;
    let imageMimeType = null;

    if (req.file) {
      const uploaded = await uploadToGridFS(req.file);
      imageFileId = uploaded.fileId;
      imageMimeType = uploaded.mimeType;
    }

    const service = await Service.create({
      ...serviceData,
      imageFileId,
      imageMimeType,
    });

    res.status(201).json({
      success: true,
      data: service,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Admin
const updateService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const data = { ...req.validatedData, ...req.body };

    if (req.file) {
      const uploaded = await uploadToGridFS(req.file);
      // delete old file if exists
      await deleteFromGridFS(service.imageFileId);
      data.imageFileId = uploaded.fileId;
      data.imageMimeType = uploaded.mimeType;
    }

    const updated = await Service.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Admin
const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    await deleteFromGridFS(service.imageFileId);
    await Service.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getServices,
  getService,
  getServiceImage,
  createService,
  updateService,
  deleteService,
};

