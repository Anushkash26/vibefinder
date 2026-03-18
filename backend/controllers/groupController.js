const Group = require('../models/group');
const User = require('../models/user');
const Mood = require('../models/mood');

// Generate a random invite code like "A3F9B2C1"
const generateInviteCode = () => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

// POST /api/groups
const createGroup = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Group name is required' });
    }

    const group = await Group.create({
      name,
      description,
      color: color || 'purple',
      owner: req.user.id,
      members: [{ user: req.user.id }],
      inviteCode: generateInviteCode(),
    });

    await User.findByIdAndUpdate(req.user.id, {
      $push: { groups: group._id },
    });

    res.status(201).json({ success: true, group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/groups
const getMyGroups = async (req, res) => {
  try {
    const groups = await Group.find({ 'members.user': req.user.id })
      .populate('owner', 'name')
      .populate('members.user', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, groups });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/groups/:id
const getGroupById = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('owner', 'name')
      .populate('members.user', 'name avatar');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.some(
      (m) => m.user._id.toString() === req.user.id
    );
    if (!isMember) {
      return res.status(403).json({ message: 'You are not a member of this group' });
    }

    res.status(200).json({ success: true, group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/groups/join
const joinGroup = async (req, res) => {
  try {
    const { inviteCode } = req.body;

    const group = await Group.findOne({ inviteCode: inviteCode.toUpperCase() });
    if (!group) {
      return res.status(404).json({ message: 'Invalid invite code' });
    }

    const alreadyMember = group.members.some(
      (m) => m.user.toString() === req.user.id
    );
    if (alreadyMember) {
      return res.status(400).json({ message: 'You are already in this group' });
    }

    group.members.push({ user: req.user.id });
    await group.save();

    await User.findByIdAndUpdate(req.user.id, {
      $push: { groups: group._id },
    });

    res.status(200).json({ success: true, message: 'Joined successfully!', group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/groups/:id
const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Only the owner can delete this group' });
    }

    await User.updateMany({ groups: group._id }, { $pull: { groups: group._id } });
    await Mood.deleteMany({ group: group._id });
    await group.deleteOne();

    res.status(200).json({ success: true, message: 'Group deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createGroup, getMyGroups, getGroupById, joinGroup, deleteGroup };