const mongoose = require('mongoose');

const SuggestionSchema = new mongoose.Schema(
  {
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group',
      required: true,
    },
    mood: {
      type: String,
      required: true,
      enum: ['Chill', 'Party', 'Nature', 'Food', 'Romantic', 'Adventure'],
    },
    places: [
  new mongoose.Schema({
    name: String,
    type: String,
    description: String,
    whyItFits: String,
    priceRange: String,
    vibeScore: Number,
  }, { _id: false })
],
    aiSummary: {
      type: String,
      default: '',
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Suggestion', SuggestionSchema);