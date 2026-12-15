const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Hair', 'Color', 'Skin', 'Nails'],
    required: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  imageUrl: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  durationMin: {
    type: Number,
    required: true,
    min: 6,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  activeAt: {
    type: Boolean,
    default: true,
  },
})

module.exports = mongoose.model('Service', serviceSchema)
