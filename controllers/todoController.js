const Todo = require('../models/todo');

const createTodo = async (req, res) => {
    const { title, description, priority, dueDate } = req.body;
    if ( !title, !description ) return res.status(400).json({ message: 'missing fields' });

    try {
        const todo = await Todo.create({
            title,
            description,
            priority,
            dueDate
        })
        return res.status(201).json({message: "Task created successfully", task: todo});

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to create task. Please try again." });
    }
}

const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        if (todos.length === 0) return res.status(404)
            .json({message: "No task found."});

        return res.status(200).json({ todos });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to retrieve tasks from records. Please try again." });
    }
}

const getTodoById = async (req, res) => {
    const id = req.params.id;

    try {
        const todo = await Todo.findById(id);
        if (!todo) return res.status(404).json({message: `Task with id ${id} not found.`});

        return res.json({ todo });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to get task. Please try again." });
    }
}

const updateTodo = async (req, res) => {
    const id = req.params.id;
    const { title, description, priority, dueDate } = req.body;
    const update = {};

    if (title !== undefined) update.title = title;
    if (description !== undefined) update.description = description;
    if (priority !== undefined) update.priority = priority;
    if (dueDate !== undefined) update.dueDate = dueDate;

    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            update,
            { returnDocument: 'after' } // returns a copy of the updated todo
        );

        console.log(updatedTodo);
        if (!updatedTodo) return res.status(404)
            .json({message: `Task with id ${id} not found.`});

        return res.status(200).json({ message: `Updated successfully.`, Task: updatedTodo });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({message: "Unable to update task. Please try again."})
    }
}

const deleteTodoById = async (req, res) => {
    const id = req.params.id;

    try {
        const deletedTodo = await Todo.findByIdAndDelete(id);
        if (!deletedTodo) return res.status(404)
            .json({message: `Task with id ${id} not found.`})

        return res.status(200).json({message: "Deleted successfully", Todo: deletedTodo});

    } catch (err) {
        console.log(err.message);
        return res.status(500).json({message: "Unable to delete task. Please try again."});
    }
}

module.exports =  {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodoById
}