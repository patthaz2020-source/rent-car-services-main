const { z } = require('zod');

const createServiceSchema = z.object({
  title: z.string().min(1, 'Title is required').trim(),
  description: z.string().min(1, 'Description is required').trim(),
  icon: z.string().trim().optional(),
  isActive: z.boolean().optional().default(true),
});

const updateServiceSchema = z.object({
  title: z.string().min(1, 'Title is required').trim().optional(),
  description: z.string().min(1, 'Description is required').trim().optional(),
  icon: z.string().trim().optional(),
  isActive: z.boolean().optional(),
});

// Coerce helpers for multipart/form-data (fields are strings)
const toBooleanOrUndefined = (value) => {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const v = value.trim().toLowerCase();
    if (v === 'true') return true;
    if (v === 'false') return false;
  }
  return undefined;
};

const validateService = (schema) => {
  return (req, res, next) => {
    try {
      const data = {
        ...req.body,
        isActive: toBooleanOrUndefined(req.body.isActive),
      };

      // Remove undefined keys so Zod defaults work properly
      Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);

      const parsed = schema.parse(data);
      req.validatedData = parsed;
      next();
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.errors || [{ message: error.message }],
      });
    }
  };
};

module.exports = {
  validateCreateService: validateService(createServiceSchema),
  validateUpdateService: validateService(updateServiceSchema),
};

