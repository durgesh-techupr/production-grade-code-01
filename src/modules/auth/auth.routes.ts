import { Router } from 'express';
import { register, login, logout, getMe, refresh } from './auth.controller';
import { protect } from '../../middlewares/auth';
import { validate } from '../../middlewares/validate';
import { registerSchema, loginSchema, refreshSchema } from './auth.validation';

const router = Router();

router.post('/register', validate(registerSchema), register);
// #swagger.tags = ['Auth']
// #swagger.description = 'Register a new user'

router.post('/login', validate(loginSchema), login);
// #swagger.tags = ['Auth']
// #swagger.description = 'User login'

router.post('/logout', protect, logout);
// #swagger.tags = ['Auth']
// #swagger.description = 'User logout'
// #swagger.security = [{ "bearerAuth": [] }]

router.get('/me', protect, getMe);
// #swagger.tags = ['Auth']
// #swagger.description = 'Get current logged-in user details'
// #swagger.security = [{ "bearerAuth": [] }]

router.post('/refresh', validate(refreshSchema), refresh);
// #swagger.tags = ['Auth']
// #swagger.description = 'Refresh access token'

export default router;
