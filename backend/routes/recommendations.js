const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

// Recommendation logic (Simple Content-Based Filtering)
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // Get user's order history
    const history = await Order.find({ user: userId }).populate('items.menuItem');

    if (history.length === 0) {
      // If no history, suggest top-rated items
      const topRated = await MenuItem.find().sort({ rating: -1 }).limit(5);
      return res.json(topRated);
    }

    // Identify user's favorite categories
    const categoryCount = {};
    history.forEach(order => {
      order.items.forEach(item => {
        const cat = item.menuItem.category;
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
      });
    });

    // Sort categories by frequency
    const sortedCategories = Object.keys(categoryCount).sort((a, b) => categoryCount[b] - categoryCount[a]);
    const topCategory = sortedCategories[0];

    // Recommend top-rated items from their favorite category that they haven't tried or just popular ones
    const recommendations = await MenuItem.find({
      category: topCategory,
      _id: { $nin: history.flatMap(order => order.items.map(item => item.menuItem._id)) }
    }).sort({ rating: -1 }).limit(5);

    // If not enough recommendations from top category, add popular items from other categories
    if (recommendations.length < 5) {
      const additional = await MenuItem.find({
        category: { $ne: topCategory },
        _id: { $nin: history.flatMap(order => order.items.map(item => item.menuItem._id)) }
      }).sort({ rating: -1 }).limit(5 - recommendations.length);
      recommendations.push(...additional);
    }

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
