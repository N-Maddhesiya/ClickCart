import express from 'express';
import { getAdminDashboard, getAdminOrders, getAdminUsers } from '../controllers/orderController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, adminOnly, getAdminDashboard);
router.get('/orders', protect, adminOnly, getAdminOrders);
router.get('/users', protect, adminOnly, getAdminUsers);

export default router;
