const { z } = require("zod");

const createVehicleSchema = z.object({
  name: z.string().min(1, "Vehicle name is required").trim(),
  brand: z.string().trim().optional(),
  model: z.string().trim().optional(),
  category: z.enum(["Luxury", "Offroad", "Vintage"], {
    errorMap: () => ({ message: "Category must be Luxury, Offroad, or Vintage" }),
  }),
  year: z.number().int().positive().optional(),
  pricePerDay: z.number().positive("Price per day must be positive"),
  transmission: z.enum(["Auto", "Manual"], {
    errorMap: () => ({ message: "Transmission must be Auto or Manual" }),
  }),
  fuelType: z.enum(["Petrol", "Diesel", "Hybrid", "Electric"], {
    errorMap: () => ({ message: "Fuel type must be Petrol, Diesel, Hybrid, or Electric" }),
  }),
  seats: z.number().int().positive().optional(),
  features: z.array(z.string()).optional().default([]),
  isAvailable: z.boolean().optional().default(true),
});

const updateVehicleSchema = z.object({
  name: z.string().min(1, "Vehicle name is required").trim().optional(),
  brand: z.string().trim().optional(),
  model: z.string().trim().optional(),
  category: z.enum(["Luxury", "Offroad", "Vintage"]).optional(),
  year: z.number().int().positive().optional(),
  pricePerDay: z.number().positive("Price per day must be positive").optional(),
  transmission: z.enum(["Auto", "Manual"]).optional(),
  fuelType: z.enum(["Petrol", "Diesel", "Hybrid", "Electric"]).optional(),
  seats: z.number().int().positive().optional(),
  features: z.array(z.string()).optional(),
  isAvailable: z.boolean().optional(),
});

// --- helpers ---
const toNumberOrUndefined = (value) => {
  if (value === undefined || value === null || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

const toBooleanOrUndefined = (value) => {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (v === "true") return true;
    if (v === "false") return false;
  }
  return undefined;
};

const toStringArrayOrUndefined = (value) => {
  if (value === undefined || value === null || value === "") return undefined;

  // already array
  if (Array.isArray(value)) return value.map(String);

  // sometimes comes as JSON string: '["AC","GPS"]'
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map(String);
      } catch (_) {
        // fall through
      }
    }
    // single feature string
    return [trimmed];
  }

  // fallback
  return [String(value)];
};

const validateVehicle = (schema) => {
  return (req, res, next) => {
    try {
      const data = {
        ...req.body,

        // numbers
        pricePerDay: toNumberOrUndefined(req.body.pricePerDay),
        year: toNumberOrUndefined(req.body.year),
        seats: toNumberOrUndefined(req.body.seats),

        // arrays
        features: toStringArrayOrUndefined(req.body.features),

        // boolean (IMPORTANT: keep undefined if not provided)
        isAvailable: toBooleanOrUndefined(req.body.isAvailable),
      };

      // Remove undefined keys so Zod defaults work properly (for create schema)
      Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);

      const parsed = schema.parse(data);
      req.validatedData = parsed; // use parsed so defaults apply
      next();
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        details: error?.errors || [{ message: error.message }],
      });
    }
  };
};

module.exports = {
  validateCreateVehicle: validateVehicle(createVehicleSchema),
  validateUpdateVehicle: validateVehicle(updateVehicleSchema),
};
