const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration
 * Optimized for 512MB production environment
 */
const mongoOptions = {
  // Connection Pool Settings (Critical for low memory)
  maxPoolSize: 5,              // Max 5 connections (default is 100!)
  minPoolSize: 1,              // Keep at least 1 connection

  // Timeouts
  serverSelectionTimeoutMS: 5000,  // Fail fast if can't connect
  socketTimeoutMS: 45000,          // Close sockets after 45s inactivity

  // Performance
  autoIndex: process.env.NODE_ENV !== 'production', // Disable auto-index in production
};

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, mongoOptions);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🔧 Pool Size: ${mongoOptions.maxPoolSize} connections`);

    // Connection events
    mongoose.connection.on('error', (err) => {
      console.error(`❌ MongoDB connection error: ${err}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️  MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });

  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error}`);
    process.exit(1);
  }
};

module.exports = connectDB;
