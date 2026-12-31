import { Router } from "express";
import { createTodo, getTodo, getOneTodo, updateTodo, toggleTodo, deleteTodo } from "../controller/todo.controller";

export const TodoRouter = Router();

TodoRouter.post('/todos', createTodo)
TodoRouter.get('/todos', getTodo)
TodoRouter.get('/todos/:id', getOneTodo)
TodoRouter.put('/todos/:id', updateTodo)
TodoRouter.patch('/todos/:id/toggle', toggleTodo)
TodoRouter.delete('/todos/:id', deleteTodo)