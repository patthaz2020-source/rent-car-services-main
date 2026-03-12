const mongoose = require("mongoose");

let bucket = null;

function initGridFS() {
  if (bucket) return bucket;

  const db = mongoose.connection.db;
  if (!db) throw new Error("MongoDB connection not ready - cannot init GridFS yet");

  // ✅ Use mongoose's mongo driver (same BSON version)
  bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "vehicleImages" });

  console.log("✅ GridFS initialized: vehicleImages");
  return bucket;
}

function getBucket() {
  if (!bucket) initGridFS(); // lazy init (good for Render cold start)
  return bucket;
}

module.exports = { initGridFS, getBucket };
