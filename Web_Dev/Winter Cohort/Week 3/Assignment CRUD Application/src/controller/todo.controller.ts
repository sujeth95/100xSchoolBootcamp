import type { Request, Response } from "express";
import { createTodoZod } from "../schema/todo.schema";
import { Todo, updateTodoSchema } from "../db/todo.db";
import { parse, success } from "zod";

// Add title, description to the mongodb database using POST endpoint
export const createTodo = async (req: Request, res: Response) => {
    const parsed = createTodoZod.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            error: "Invalid data entered"
        });
    }


    try {
        const result = await Todo.create({
            title: parsed.data.title,
            description: parsed.data.description,
            completed: parsed.data.completed
        })

        return res.status(201).json({
            success: true,
            message: "TODO created successfully",
            todo: result,
        })
    } catch (err) {
        const existingTodo = await Todo.findOne({
            title: parsed.data.title
        })

        if (existingTodo) {
            return res.status(400).json({
                success: false,
                error: "Duplicated data found"
            })
        }

        return res.status(500).json({
            success: false,
            error: "Unable to create TODO"
        })
    }

}

// Fetch all todo using GET endpoint
export const getTodo = async (req: Request, res: Response) => {
    try {
        const result = await Todo.find();

        return res.status(200).json({
            success: true,
            todos: result
        })
    } catch (err) {
        return res.status(404).json({
            success: false,
            error: "Unable to fetch Todos"
        })
    }
}

// Fetch one single with help of id using GET endpoint
export const getOneTodo = async (req: Request, res: Response) => {
    const id = req.params.id;

    try {
        const result = await Todo.findOne({
            _id: id
        })

        return res.status(200).json({
            success: true,
            todo: result
        })
    } catch (err) {
        return res.status(404).json({
            success: false,
            error: `Unable to fetch todo id: ${id}`
        })
    }
}


// Update existing todo using PUT endpoint
export const updateTodo = async (req: Request, res: Response) => {
    const id = req.params.id;
    const parsed = createTodoZod.safeParse(req.body)

    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            error: "Invalid data entered"
        });
    }

    try {
        const existingTodo = await updateTodoSchema.findOne({
            _id: id
        })

        if (!existingTodo) {
            return res.status(404).json({
                success: false,
                error: "Could not find the todo"
            });
        }

        existingTodo.title = parsed.data.title;
        existingTodo.description = parsed.data.description;
        existingTodo.completed = parsed.data.completed;

        const result = await existingTodo.save();

        return res.status(200).json({
            success: true,
            todo: result
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: "Unable to update the todo"
        })
    }
}

export const toggleTodo = async (req: Request, res: Response) => {
    const id = req.params.id;

    try {
        const existingTodo = await Todo.findOne({
            _id: id
        })

        if (!existingTodo) {
            return res.status(404).json({
                success: false,
                error: "Unable to find the todo"
            });
        }

        existingTodo.completed = !existingTodo.completed;

        const result = await existingTodo.save();

        return res.status(200).json({
            success: true,
            message: "Aaa mere sona babu tumahara toggle ho gaya re",
            todo: result

        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: "Unable to toggle"
        })
    }
}


export const deleteTodo = async (req: Request, res: Response) => {
    const id = req.params.id;

    try {
        const existingTodo = await Todo.findOne({
            _id: id
        })

        if(!existingTodo){
            return res.status(404).json({
                success: false,
                error: "Todo not found"
            })
        }

        const result = await existingTodo.deleteOne();
        return res.status(200).json({
            success: true,
            message: "TODO deleted successfully"
        })
        
    } catch (err){
        return res.status(500).json({
            success: false,
            error: "Something went wrong"
        })
    }
}