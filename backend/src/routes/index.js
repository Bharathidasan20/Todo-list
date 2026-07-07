const express = require('express');
const router = express.Router();

router.use('/users', require('./users.router'));
router.use('/todos', require('./todo.router'));

module.exports = router;