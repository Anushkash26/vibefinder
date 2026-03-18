const mongoose = require('mongoose');

const GroupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Group name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    inviteCode: {
      type: String,
      unique: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        joinedAt: { type: Date, default: Date.now },
      },
    ],
    color: {
      type: String,
      default: 'purple',
      enum: ['purple', 'pink', 'green', 'cyan', 'orange', 'red'],
    },
    currentMood: {
      type: String,
      default: null,
      enum: ['Chill', 'Party', 'Nature', 'Food', 'Romantic', 'Adventure', null],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Group', GroupSchema);