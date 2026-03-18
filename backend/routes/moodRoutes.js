const express = require('express');
const router = express.Router();
const { submitMood, getGroupMoods } = require('../controllers/moodController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/:groupId', submitMood);
router.get('/:groupId', getGroupMoods);

module.exports = router;