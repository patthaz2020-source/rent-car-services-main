const mongoose = require("mongoose");
const { initGridFS } = require("../utils/gridfs");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // ✅ Initialize GridFS only after connection is open
    mongoose.connection.once("open", () => {
      initGridFS();
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
