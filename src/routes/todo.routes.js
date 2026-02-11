const router = require("express").Router();
const auth = require("../middleware/auth");
const todo = require("../controllers/todo.controller");

router.use(auth);

router.post("/", todo.createTodo);
router.get("/", todo.getAll);

router.get("/stats/info", todo.stats);
router.delete("/remove-checked", todo.removeChecked);

router.put("/:id/toggle", todo.toggle);
router.put("/:id", todo.updateTodo);
router.delete("/:id", todo.deleteTodo);

module.exports = router;
