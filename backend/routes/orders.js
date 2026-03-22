const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');

// Place an order
router.post('/', async (req, res) => {
  try {
    const { userId, items, totalPrice } = req.body;
    const order = new Order({ user: userId, items, totalPrice, status: 'completed' });
    await order.save();

    // Update user's history
    await User.findByIdAndUpdate(userId, { $push: { history: order._id } });

    res.json({ message: 'Order placed successfully', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user order history
router.get('/history/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId }).populate('items.menuItem');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
