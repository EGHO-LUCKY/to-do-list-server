const router = require("express").Router();
const todoController = require("../controllers/todoController");
const { validateDate, validatePriority, validateId } = require("../middleware/validdate");

router.post("/todo", validateDate, validatePriority, todoController.createTodo);
router.get("/todo", todoController.getTodos);
router.get("/todo/:id", validateId, todoController.getTodoById);
router.post("/todo/:id", validateId, validateDate, validatePriority, todoController.updateTodo);
router.delete("/todo/:id", validateId, todoController.deleteTodoById);

module.exports = router;
