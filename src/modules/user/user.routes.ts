import { Router } from 'express';
import { getProfile } from './user.controller';
import { protect } from '../../middlewares/auth';

const router = Router();

router.get('/profile', protect, getProfile);
// #swagger.tags = ['Users']
// #swagger.description = 'Get user profile'
// #swagger.security = [{ "bearerAuth": [] }]

export default router;
