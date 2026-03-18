const Mood = require('../models/mood');
const Group = require('../models/group');
const mongoose = require('mongoose');

// POST /api/moods/:groupId
const submitMood = async (req, res) => {
  try {
    const { mood, description } = req.body;
    const { groupId } = req.params;

    const group = await Group.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const isMember = group.members.some(
      (m) => m.user.toString() === req.user.id
    );
    if (!isMember) return res.status(403).json({ message: 'Not a group member' });

    // Upsert: update if exists, create if not
    await Mood.findOneAndUpdate(
      { user: req.user.id, group: groupId },
      { mood, description },
      { upsert: true, new: true }
    );

    // Recalculate majority mood
    const result = await Mood.aggregate([
      { $match: { group: new mongoose.Types.ObjectId(groupId) } },
      { $group: { _id: '$mood', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
    ]);

    const majorityMood = result.length > 0 ? result[0]._id : null;
    group.currentMood = majorityMood;
    await group.save();

    res.status(200).json({ success: true, message: 'Mood submitted!', groupMood: majorityMood });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/moods/:groupId
const getGroupMoods = async (req, res) => {
  try {
    const { groupId } = req.params;

    const moods = await Mood.find({ group: groupId }).populate('user', 'name avatar');

    const tally = {};
    moods.forEach((m) => {
      tally[m.mood] = (tally[m.mood] || 0) + 1;
    });

    const group = await Group.findById(groupId);

    res.status(200).json({
      success: true,
      moods,
      tally,
      currentMood: group.currentMood,
      totalVotes: moods.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitMood, getGroupMoods };