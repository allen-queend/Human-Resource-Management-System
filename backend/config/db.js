const mongoose = require('mongoose');

module.exports = async function connectDB() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hrms';
    await mongoose.connect(uri);
    console.log('MongoDB connected:', uri);
  } catch (e) {
    console.error('MongoDB connection error:', e.message);
    process.exit(1);
  }
};
