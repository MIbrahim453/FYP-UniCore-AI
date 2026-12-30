import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/health', healthRoutes);

// Register future module routes here, e.g.:
// router.use('/auth', authRoutes);

export default router;
