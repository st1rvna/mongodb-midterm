const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/taskController');

router.get('/stats', ctrl.getStats);
router.get('/search', ctrl.search);
router.get('/', ctrl.getAll);
router.post('/', ctrl.createTask);
router.get('/:id', ctrl.getOne);
router.delete('/:id', ctrl.delete);

module.exports = router;