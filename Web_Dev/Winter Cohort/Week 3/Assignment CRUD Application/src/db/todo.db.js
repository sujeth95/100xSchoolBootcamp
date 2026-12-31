import mongoose from "mongoose";


const createTodo = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    description: { type: String },
    completed: {
        type: Boolean,
        enum: [true, false],
        default: false
    }
})

export const Todo = mongoose.model('Todos', createTodo)

const updateTodo = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    completed: {
        type: Boolean,
        enum: [true, false],    
        default: false
    }
})

export const updateTodoSchema = mongoose.model('Todo', updateTodo)