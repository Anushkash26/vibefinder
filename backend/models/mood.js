const mongoose = require('mongoose');

const MoodSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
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
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

// One mood per user per group
MoodSchema.index({ user: 1, group: 1 }, { unique: true });

module.exports = mongoose.model('Mood', MoodSchema);