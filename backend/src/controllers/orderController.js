import { Order } from '../models/Order.js';

const couponMap = {
  SAVE10: 0.1,
  SAVE20: 0.2
};

export const createOrder = async (req, res) => {
  const { items, shippingAddress, couponCode } = req.body;
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const discountRate = couponMap[couponCode] || 0;
  const discountAmount = subtotal * discountRate;
  const shippingFee = subtotal > 100 ? 0 : 8;
  const totalAmount = subtotal - discountAmount + shippingFee;

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    couponCode,
    subtotal,
    discountAmount,
    shippingFee,
    totalAmount,
    paymentStatus: 'paid'
  });

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};

export const getAnalytics = async (req, res) => {
  const [summary] = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalAmount' },
        totalOrders: { $sum: 1 }
      }
    }
  ]);

  res.json({
    totalSales: summary?.totalSales || 0,
    totalOrders: summary?.totalOrders || 0
  });
};
