// exports.getAllTodos = async (req, res) => {
//   try {
//     const todos = await todoService.getAllTodos();
//     res.json(todos);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.getTodoById = async (req, res) => {
//   try {
//     const todo = await todoService.getTodoById(req.params.id);
//     if (!todo) {
//       return res.status(404).json({ message: "Todo not found" });
//     }
//     res.json(todo);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.createTodo = async (req, res) => {
//   try {
//     const newTodo = await todoService.createTodo(req.body);
//     res.status(201).json(newTodo);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.updateTodo = async (req, res) => {
//   try {
//     const updatedTodo = await todoService.updateTodo(req.params.id, req.body);
//     if (!updatedTodo) {
//       return res.status(404).json({ message: "Todo not found" });
//     }
//     res.json(updatedTodo);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.deleteTodo = async (req, res) => {
//   try {
//     const deletedTodo = await todoService.deleteTodo(req.params.id);
//     if (!deletedTodo) {
//       return res.status(404).json({ message: "Todo not found" });
//     }
//     res.json({ message: "Todo deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.getTodosByUserId = async (req, res) => {
//   try {
//     const todos = await todoService.getTodosByUserId(req.params.userId);
//     res.json(todos);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const db = require('../models/index')

exports.getAllTodos = async (req, res) => {
    try {
        const todos = await db.todo.findAll();
        console.log(JSON.stringify(todos,null,3))
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTodoById = async (req, res) => {
    try {
        const todo = await todoService.getTodoById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createTodo = async (req, res) => {
    try {        const newTodo = await todoService.createTodo(req.body);
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateTodo = async (req, res) => {
    try {
        const updatedTodo = await todoService.updateTodo(req.params.id, req.body);
        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.json(updatedTodo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const deletedTodo = await todoService.deleteTodo(req.params.id);
        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTodosByUserId = async (req, res) => {
    try {
        const todos = await todoService.getTodosByUserId(req.params.userId);
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

