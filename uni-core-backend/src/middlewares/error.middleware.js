import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import { ZodError } from 'zod';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';

/**
 * Converts known library errors into ApiError instances.
 * Anything unrecognised becomes a generic 500.
 */
function normalizeError(err) {
  if (err instanceof ApiError) return err;

  // Zod request validation
  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    return ApiError.badRequest('Validation failed', errors);
  }

  // Mongoose schema validation
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return ApiError.badRequest('Validation failed', errors);
  }

  // Invalid ObjectId or type cast
  if (err instanceof mongoose.Error.CastError) {
    return ApiError.badRequest(`Invalid value for field '${err.path}'`);
  }

  // MongoDB duplicate key
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue ?? {});
    return ApiError.conflict(
      `Duplicate value for field(s): ${fields.join(', ') || 'unknown'}`,
      fields.map((field) => ({ field, message: 'Already exists' }))
    );
  }

  // JWT (TokenExpiredError extends JsonWebTokenError, so check it first)
  if (err instanceof jwt.TokenExpiredError) {
    return ApiError.unauthorized('Token has expired');
  }
  if (err instanceof jwt.JsonWebTokenError || err instanceof jwt.NotBeforeError) {
    return ApiError.unauthorized('Invalid token');
  }

  // body-parser errors (malformed JSON, payload too large, etc.)
  if (err.type === 'entity.parse.failed') {
    return ApiError.badRequest('Malformed JSON in request body');
  }
  if (err.type === 'entity.too.large') {
    return new ApiError(413, 'Request body is too large');
  }

  // Other http-errors style errors with a client status code
  const status = err.statusCode ?? err.status;
  if (err.expose && status >= 400 && status < 500) {
    return new ApiError(status, err.message);
  }

  const internal = new ApiError(500, 'Internal server error');
  internal.isOperational = false;
  return internal;
}

// Express identifies error handlers by their 4-argument signature, so `next` must stay.
export default function errorHandler(err, req, res, next) {
  const apiError = normalizeError(err);

  if (!apiError.isOperational || apiError.statusCode >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, err);
  }

  const body = {
    success: false,
    message: apiError.message,
  };

  if (apiError.errors) body.errors = apiError.errors;

  if (!env.isProduction) {
    body.stack = err.stack;
  }

  res.status(apiError.statusCode).json(body);
}
