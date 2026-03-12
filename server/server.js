// server/server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");
const { initGridFS } = require("./utils/gridfs");

// Routes
const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

/**
 * ✅ CORS ORIGINS
 * Set in Render backend service:
 * CLIENT_URL=https://rent-car-services-3etv.onrender.com
 *
 * If you have more than one frontend:
 * CLIENT_URL=https://rent-car-services-3etv.onrender.com,https://another-frontend.com
 */
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// ✅ Helmet
// We keep helmet ON, but ensure it doesn't block images or cross-origin fetches.
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // IMPORTANT for images
  })
);

// ✅ CORS middleware
// - Allows requests from allowedOrigins
// - Allows requests with no Origin (curl/postman)
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      // exact matches
      if (allowedOrigins.includes(origin)) return callback(null, true);

      // optional: allow Render preview subdomains automatically (uncomment if you want)
      // if (origin.endsWith(".onrender.com")) return callback(null, true);

      return callback(new Error(`CORS blocked for origin: ${origin}`), false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ✅ Make sure OPTIONS preflight works
app.options("*", cors());

app.use(morgan("dev"));
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// Basic endpoints
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Rent Car API is running" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

// Error handler (must be last,,,,,,,,)
app.use(errorHandler);

// Start server only after DB connect + GridFS init
const PORT = process.env.PORT || 5001;

(async () => {
  try {
    await connectDB();
    initGridFS();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`✅ Allowed Origins: ${allowedOrigins.join(", ")}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
})();
