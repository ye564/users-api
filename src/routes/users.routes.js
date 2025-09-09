import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listUsers } from '../controllers/users.controller.js';

const router = Router();

router.get('/', requireAuth, listUsers);

export default router;
