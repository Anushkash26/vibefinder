const express = require('express');
const router = express.Router();
const { getSuggestions } = require('../controllers/suggestionController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/:groupId', getSuggestions);

module.exports = router;