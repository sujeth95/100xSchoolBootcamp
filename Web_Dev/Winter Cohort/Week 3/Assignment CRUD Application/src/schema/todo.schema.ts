import { z } from 'zod'


export const createTodoZod = z.object({
    title: z.string().min(3).trim(),
    description: z.string().min(2).max(100),
    completed: z.boolean().default(false)
})

// export const UpdateTodoZod = z.object({
//     title: z.string().min(3).trim(),
//     description: z.string().min(2).max(100),
//     completed: z.boolean().default(false)
// })
