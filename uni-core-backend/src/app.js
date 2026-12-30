import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';

import env from './config/env.js';
import routes from './routes/index.js';
import notFound from './middlewares/not-found.middleware.js';
import errorHandler from './middlewares/error.middleware.js';
import ApiError from './utils/ApiError.js';
import dns from 'dns';

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

app.disable('x-powered-by');

// Security headers
app.use(helmet());

// CORS: only allow the configured frontend origin(s); credentials for auth cookies
app.use(
  cors({
    origin: env.CLIENT_URLS,
    credentials: true,
  })
);

// Global API rate limit: 100 requests per 15 minutes per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next, options) =>
    next(new ApiError(options.statusCode, 'Too many requests, please try again later')),
});

// Request logging
if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.isProduction ? 'combined' : 'dev'));
}

app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

app.use('/api', apiLimiter);
app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
