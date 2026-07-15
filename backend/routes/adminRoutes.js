import express from 'express';
import { getStats, getAdminPosts } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/stats', getStats);
router.get('/posts', getAdminPosts);

export default router;
