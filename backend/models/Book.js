const mongoose = require('mongoose');

// Define Book schema
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Export Book model
module.exports = mongoose.model('Book', bookSchema);
