import { Router } from 'express';
import { getAppHealth, getDbHealth } from '../controllers/health.controller.js';

const router = Router();

router.get('/', getAppHealth);
router.get('/db', getDbHealth);

export default router;
