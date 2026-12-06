const { Schema, model } = require('mongoose');

const todoSchema = new Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String},
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    dueDate: { type: Date, default: null }
}, { timestamps: true });

module.exports = model('Todo', todoSchema);