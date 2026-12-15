const mongoose = require('mongoose')

const stylistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  bio: {
    type: String,
    trim: true,
    default: null,
  },
  experienceYears: {
    type: Number,
    default: 0,
    min: 0,
  },
  imageUrl: {
    type: String,
    trim: true,
    maxlength: 500,
    default: null,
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

module.exports = mongoose.model('Stylist', stylistSchema)
