const mongoose = require('mongoose');
const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌", error.message);
    throw error; // rethrow to let IIFE handle it
  }
};

module.exports = {connectMongoDB};