import { Router } from 'express';
import { createOrder, getAnalytics, getMyOrders, getOrders } from '../controllers/orderController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', protect, createOrder);
router.get('/mine', protect, getMyOrders);
router.get('/', protect, adminOnly, getOrders);
router.get('/analytics/summary', protect, adminOnly, getAnalytics);

export default router;
