import Order from '../models/Order.js';
import Payment from '../models/Payment.js';

export const createOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    const mockOrder = {
      id: `order_${Date.now()}`,
      amount: Number(amount) * 100,
      currency,
      receipt
    };
    res.json(mockOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id) {
      return res.status(400).json({ message: 'Missing payment fields' });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.payment.status = 'paid';
    order.payment.razorpayOrderId = razorpay_order_id;
    order.payment.razorpayPaymentId = razorpay_payment_id;
    order.status = 'paid';
    await order.save();

    await Payment.create({
      order: order._id,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      amount: order.total,
      status: 'captured'
    });

    res.json({ success: true, message: 'Payment verified' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
