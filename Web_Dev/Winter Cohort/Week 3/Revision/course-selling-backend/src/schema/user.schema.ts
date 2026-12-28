import { z } from "zod";

export const signupSchema = z.object({
    name: z.string().min(2).trim(),
    password: z.string().min(8),
    email: z.string().trim().transform((email) => email.toLowerCase())
})  

export const signinSchema = z.object({
    name: z.string().min(2).trim(),
    password: z.string().min(8)
})