const express = require('express');
const router = express.Router();
const {
  getServices,
  getService,
  getServiceImage,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const auth = require('../middleware/auth');
const upload = require('../middleware/uploadMemory');
const {
  validateCreateService,
  validateUpdateService,
} = require('../validators/serviceValidator');

router.get('/', getServices);
// image endpoint should be checked before generic id route
router.get('/:id/image', getServiceImage);
router.get('/:id', getService);
router.post('/', auth, upload.single('image'), validateCreateService, createService);
router.put('/:id', auth, upload.single('image'), validateUpdateService, updateService);
router.delete('/:id', auth, deleteService);

module.exports = router;

