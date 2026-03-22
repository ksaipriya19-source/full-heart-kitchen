const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find();
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get items by category
router.get('/category/:category', async (req, res) => {
  try {
    const items = await MenuItem.find({ category: req.params.category });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed data route (temporary for testing)
router.post('/seed', async (req, res) => {
  try {
    const data = [
      { name: 'Plain Dosa', category: 'Tiffin', subCategory: 'Dosa', price: 50, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc' },
      { name: 'Masala Dosa', category: 'Tiffin', subCategory: 'Dosa', price: 70, rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4' },
      { name: 'Idli', category: 'Tiffin', subCategory: 'Idli', price: 40, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc' },
      { name: 'Poori', category: 'Tiffin', subCategory: 'Poori', price: 60, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc' },
      { name: 'Mutton Biryani', category: 'Non-veg', subCategory: 'Biryani', price: 350, rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8' },
      { name: 'Chicken Biryani', category: 'Non-veg', subCategory: 'Biryani', price: 250, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc' },
      { name: 'Paneer Rice', category: 'Veg', subCategory: 'Rice', price: 150, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' },
      { name: 'Tomato Soup', category: 'Soup', subCategory: 'Tomato', price: 80, rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d' },
      { name: 'Veggie Burger', category: 'Burger', subCategory: 'Veg', price: 120, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
      { name: 'Classic Pizza', category: 'Pizza', subCategory: 'Classic', price: 250, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591' },
      { name: 'Orange Juice', category: 'Drinks', subCategory: 'Juice', price: 60, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d' },
      { name: 'French Fries', category: 'Fries & Snacks', subCategory: 'Fries', price: 90, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877' },
      { name: 'Classic Veg Roll', category: 'Rolls & Wraps', subCategory: 'Roll', price: 80, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc' },
    ];
    await MenuItem.insertMany(data);
    res.json({ message: 'Menu items seeded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
