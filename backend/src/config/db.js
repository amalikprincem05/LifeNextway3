const mongoose = require('mongoose');

let isMongoConnected = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lifenextway';
  mongoose.set('strictQuery', true);

  try {
    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      maxPoolSize: 20,
      serverSelectionTimeoutMS: 10000,
      family: 4,
    });
    isMongoConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (err) {
    isMongoConnected = false;
    console.warn(`MongoDB unavailable (${err.message}). Running with in-memory fallback store.`);
  }
  return isMongoConnected;
};

const getDbStatus = () => isMongoConnected && mongoose.connection.readyState === 1;

module.exports = { connectDB, getDbStatus };
