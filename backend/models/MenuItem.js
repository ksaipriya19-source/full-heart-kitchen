const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // Tiffin, Veg, Non-veg, etc.
  subCategory: { type: String, required: true }, // dosa, idli, mutton biryani, etc.
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  imageUrl: { type: String, default: 'https://via.placeholder.com/150' },
  description: { type: String },
  ingredients: [String],
  isPopular: { type: Boolean, default: false }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
