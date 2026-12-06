const { model } = require('mongoose');

const todoSchema = new Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String},
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    dueDate: { type: Date, default: null },
    userId: { type: String, default: 'guest'}
}, { timestamps: true });

module.exports = model('Todo', todoSchema);