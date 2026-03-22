require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const menuData = [
  // Tiffin
  { name: 'Classic Dosa', category: 'Tiffin', subCategory: 'Dosa', price: 60, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Soft Idli (2pcs)', category: 'Tiffin', subCategory: 'Idli', price: 40, rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Hot Poori (3pcs)', category: 'Tiffin', subCategory: 'Poori', price: 70, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1626132646529-500637532537?auto=format&fit=crop&w=800&q=80' },
  { name: 'Ven Pongal', category: 'Tiffin', subCategory: 'Pongal', price: 80, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1601050633647-8f8f1f3ca419?auto=format&fit=crop&w=800&q=80' },
  { name: 'Veg Kichidi', category: 'Tiffin', subCategory: 'Kichidi', price: 75, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1601050633647-8f8f1f3ca419?auto=format&fit=crop&w=800&q=80' },

  // Veg
  { name: 'Gobi Fried Rice', category: 'Veg', subCategory: 'Gobi Rice', price: 120, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80' },
  { name: 'Paneer Fried Rice', category: 'Veg', subCategory: 'Paneer Rice', price: 150, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1599481238640-4c1288750d7a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mushroom Rice', category: 'Veg', subCategory: 'Mushroom Rice', price: 140, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80' },
  { name: 'Full Meals', category: 'Veg', subCategory: 'Meals', price: 200, rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Veg Pulav', category: 'Veg', subCategory: 'Veg Rice', price: 130, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1596797038583-18a65a153ca9?auto=format&fit=crop&w=800&q=80' },

  // Non-veg
  { name: 'Mutton Biryani', category: 'Non-veg', subCategory: 'Mutton Biryani', price: 350, rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chicken Biryani', category: 'Non-veg', subCategory: 'Chicken Biryani', price: 250, rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chicken Roast', category: 'Non-veg', subCategory: 'Chicken Roast', price: 180, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fish Fry', category: 'Non-veg', subCategory: 'Fish Fry', price: 220, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1599249300675-c39f1dd2d6be?auto=format&fit=crop&w=800&q=80' },
  { name: 'Egg Fried Rice', category: 'Non-veg', subCategory: 'Egg Rice', price: 120, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1512058560366-cd2427ff56f3?auto=format&fit=crop&w=800&q=80' },

  // Soups
  { name: 'Tomato Soup', category: 'Soup', subCategory: 'Tomato soup', price: 90, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sweet Corn Soup', category: 'Soup', subCategory: 'corn soup', price: 100, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Veggie Wheat Corn', category: 'Soup', subCategory: 'veggies wheat corn', price: 110, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d?auto=format&fit=crop&w=800&q=80' },

  // Salads
  { name: 'Leafy Green Salad', category: 'Salads', subCategory: 'leafy green salads', price: 150, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Creamy Potato Salad', category: 'Salads', subCategory: 'creamy potato salads', price: 130, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1540432797114-187727afd19b?auto=format&fit=crop&w=800&q=80' },
  { name: 'Refreshing Fruit Salad', category: 'Salads', subCategory: 'refreshing fruit salads', price: 160, rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1540432797114-187727afd19b?auto=format&fit=crop&w=800&q=80' },

  // Burger
  { name: 'Veggie Regular', category: 'Burger', subCategory: 'veggie regular', price: 120, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80' },
  { name: 'Cheese Veggie', category: 'Burger', subCategory: 'cheese veggie', price: 140, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80' },
  { name: 'Regular Chicken', category: 'Burger', subCategory: 'regular chicken', price: 160, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Cheese Chicken', category: 'Burger', subCategory: 'cheese chicken', price: 180, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },

  // Pizza
  { name: 'Classic Pizza', category: 'Pizza', subCategory: 'classic pizza', price: 250, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
  { name: 'Double Cheese Pizza', category: 'Pizza', subCategory: 'double cheese pizza', price: 300, rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1574129624452-b6503461447a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tandoori Paneer Ultimate', category: 'Pizza', subCategory: 'tandoori paneer ultimate cheese pizza', price: 350, rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },

  // Drinks
  { name: 'Fresh Orange Juice', category: 'Drinks', subCategory: 'orange juice', price: 80, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mixed Fruit Juice', category: 'Drinks', subCategory: 'fruit juice', price: 90, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Apple Juice', category: 'Drinks', subCategory: 'apple juice', price: 100, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=800&q=80' },
  { name: 'Pineapple Juice', category: 'Drinks', subCategory: 'pineapple juice', price: 90, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1589733901241-5e391270dd05?auto=format&fit=crop&w=800&q=80' },

  // Fries and Snacks
  { name: 'Veggie Sandwich', category: 'Fries & Snacks', subCategory: 'veggie sandwich', price: 110, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80' },
  { name: 'Salted French Fries', category: 'Fries & Snacks', subCategory: 'salted French fries', price: 90, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80' },
  { name: 'Veg Masala Fries', category: 'Fries & Snacks', subCategory: 'veg masala', price: 120, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80' },
  { name: 'Peri-Peri French Fries', category: 'Fries & Snacks', subCategory: 'peri-peri French fries', price: 130, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80' },

  // Rolls and Wraps
  { name: 'Classic Veg Roll', category: 'Rolls & Wraps', subCategory: 'classic veg roll', price: 100, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Egg Roll', category: 'Rolls & Wraps', subCategory: 'egg roll', price: 120, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chicken Roll', category: 'Rolls & Wraps', subCategory: 'chicken roll', price: 150, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80' },
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding...');
    await MenuItem.deleteMany({});
    await MenuItem.insertMany(menuData);
    console.log('Seeding completed successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('Error seeding data:', err);
    process.exit(1);
  });
