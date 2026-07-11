import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, subtotal, total, payment } = req.body;

    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      if (product.stock < item.quantity) return res.status(400).json({ message: 'Insufficient stock' });
      product.stock -= item.quantity;
      await product.save();
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity: item.quantity });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      payment: { ...payment, status: 'paid' },
      subtotal,
      total,
      status: 'paid'
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminUsers = async (req, res) => {
  try {
    const users = await (await import('../models/User.js')).default.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminDashboard = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const orders = await Order.find();
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    res.json({ totalOrders, totalProducts, revenue, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
