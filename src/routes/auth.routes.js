import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';

const router = Router();

// post para loguearse y sacar el token
router.post('/login', AuthController.login);

export default router;