import mongoose from 'mongoose';
import env from './env.js';

mongoose.connection.on('connected', () => {
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
});

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected');
});

mongoose.connection.on('error', (error) => {
  console.error(`MongoDB connection error: ${error.message}`);
});

export async function connectDB() {
  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.DB_NAME,
    serverSelectionTimeoutMS: 10000,
    autoIndex: !env.isProduction,
  });
}

export async function disconnectDB() {
  await mongoose.connection.close();
}
