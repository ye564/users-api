import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { register, login, logout } from '../controllers/auth.controller.js';

const router = Router();

router.post('/login', login);
router.post('/register', register);
router.post('/logout', requireAuth, logout);

export default router;
