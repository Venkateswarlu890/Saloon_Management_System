const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    trim: true,
    default: null,
  },
  durationMinutes: {
    type: Number,
    required: true,
    minlength: 4,
  },
  price: {
    type: Number,
    required: true,
    minlength: 4,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Service', serviceSchema)
