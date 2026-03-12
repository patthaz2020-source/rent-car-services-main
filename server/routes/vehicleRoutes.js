const express = require("express");
const router = express.Router();

const {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getVehicleImage,
} = require("../controllers/vehicleController");

const auth = require("../middleware/auth");
const upload = require("../middleware/uploadMemory"); // memoryStorage
const {
  validateCreateVehicle,
  validateUpdateVehicle,
} = require("../validators/vehicleValidator");

router.get("/", getVehicles);
router.get("/:id", getVehicle);

// ✅ image route
router.get("/:id/image", getVehicleImage);

// ✅ Admin routes (protected)
router.post("/", auth, upload.single("image"), validateCreateVehicle, createVehicle);
router.put("/:id", auth, upload.single("image"), validateUpdateVehicle, updateVehicle);
router.delete("/:id", auth, deleteVehicle);

module.exports = router;
