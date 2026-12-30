import mongoose from 'mongoose';
import env from '../config/env.js';
import { sendSuccess } from '../utils/apiResponse.js';

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export function getAppHealth(req, res) {
  return sendSuccess(res, {
    message: 'UniCore API is running',
    data: {
      status: 'healthy',
      environment: env.NODE_ENV,
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
}

export async function getDbHealth(req, res) {
  const { readyState } = mongoose.connection;
  const state = DB_STATES[readyState] ?? 'unknown';

  if (readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database is unavailable',
      data: { status: 'unhealthy', database: state },
    });
  }

  const startedAt = Date.now();
  try {
    await mongoose.connection.db.admin().ping();
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Database ping failed',
      data: { status: 'unhealthy', database: state },
    });
  }

  return sendSuccess(res, {
    message: 'Database connection is healthy',
    data: {
      status: 'healthy',
      database: state,
      name: mongoose.connection.name,
      latencyMs: Date.now() - startedAt,
    },
  });
}
