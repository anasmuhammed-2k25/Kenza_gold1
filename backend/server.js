import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Configure public DNS servers to resolve MongoDB Atlas SRV records reliably (fixes querySrv ECONNREFUSED on Windows / local router DNS)
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('⚠️ Could not set custom DNS servers:', err.message);
}

dotenv.config();

const app = express();

// Configure CORS
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://kenza-gold1-2rfj.vercel.app',
  ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL.replace(/\/$/, '')] : []),
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, postman)
    if (!origin || allowedOrigins.includes(origin) || /^https:\/\/kenza-gold1-2rfj.*\.vercel\.app$/.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS policy: Origin ${origin} is not allowed`), false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

let cachedConn = null;

const connectDB = async () => {
  if (cachedConn && mongoose.connection.readyState === 1) {
    return cachedConn;
  }
  const uri = process.env.MONGO_URI;
  try {
    if (!uri || uri.includes('CLUSTER_NAME')) {
      throw new Error("MONGO_URI is missing or contains placeholder 'CLUSTER_NAME'.");
    }
    cachedConn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${cachedConn.connection.host}`);
    return cachedConn;
  } catch (error) {
    console.error(`MongoDB Atlas Connection Error: ${error.message}`);
    if (!process.env.VERCEL) {
      console.log(`Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/kenza_gold)...`);
      try {
        cachedConn = await mongoose.connect('mongodb://127.0.0.1:27017/kenza_gold');
        console.log(`MongoDB Connected (Local Fallback): ${cachedConn.connection.host}`);
        return cachedConn;
      } catch (localErr) {
        console.error(`Local MongoDB Connection Error: ${localErr.message}`);
        process.exit(1);
      }
    }
    throw error;
  }
};

// Ensure DB is connected before handling API requests (essential for Vercel serverless)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed', error: err.message });
  }
});

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Kenza Gold API is running....' });
});

// 404 Not Found Middleware
app.use((req, res, next) => {
  res.status(404).json({ message: `Not Found - ${req.originalUrl}` });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;

