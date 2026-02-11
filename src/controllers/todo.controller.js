const { v4: uuid } = require("uuid");
const { todos } = require("../data/db");

exports.createTodo = (req, res) => {
  const todo = {
    id: uuid(),
    title: req.body.title,
    isCompleted: false,
    userId: req.userId
  };
  todos.push(todo);
  res.json(todo);
};

exports.getAll = (req, res) => {
  res.json(todos.filter(t => t.userId === req.userId));
};

exports.updateTodo = (req, res) => {
  const todo = todos.find(
    t => t.id === req.params.id && t.userId === req.userId
  );
  if (!todo) return res.status(404).json({ message: "Not found" });

  todo.title = req.body.title;
  res.json(todo);
};

exports.deleteTodo = (req, res) => {
  const index = todos.findIndex(
    t => t.id === req.params.id && t.userId === req.userId
  );
  if (index === -1) return res.status(404).json({ message: "Not found" });

  todos.splice(index, 1);
  res.json({ message: "Deleted" });
};

exports.toggle = (req, res) => {
  const todo = todos.find(
    t => t.id === req.params.id && t.userId === req.userId
  );
  if (!todo) return res.status(404).json({ message: "Not found" });

  todo.isCompleted = !todo.isCompleted;
  res.json(todo);
};

exports.stats = (req, res) => {
  const myTodos = todos.filter(t => t.userId === req.userId);
  const completed = myTodos.filter(t => t.isCompleted).length;

  res.json({ completed, total: myTodos.length });
};

exports.removeChecked = (req, res) => {
  for (let i = todos.length - 1; i >= 0; i--) {
    if (todos[i].userId === req.userId && todos[i].isCompleted) {
      todos.splice(i, 1);
    }
  }
  res.json({ message: "Checked removed" });
};
