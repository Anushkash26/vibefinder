const express = require('express');
const router = express.Router();
const { createGroup, getMyGroups, getGroupById, joinGroup, deleteGroup } = require('../controllers/groupController');
const { protect } = require('../middleware/auth');

router.use(protect); // all group routes require login

router.post('/', createGroup);
router.get('/', getMyGroups);
router.get('/:id', getGroupById);
router.post('/join', joinGroup);
router.delete('/:id', deleteGroup);

module.exports = router;