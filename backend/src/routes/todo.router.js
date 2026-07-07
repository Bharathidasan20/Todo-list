const express = require('express');
const router = express.Router();

const todoController = require('../controllers/todo.Controller');
router.get('/', todoController.getAllTodos);
router.get('/:id', todoController.getTodoById);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);
router.get('/user/:userId', todoController.getTodosByUserId);

module.exports = router;