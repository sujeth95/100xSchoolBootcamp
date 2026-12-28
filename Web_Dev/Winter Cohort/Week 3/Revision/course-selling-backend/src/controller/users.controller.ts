import { type Response, type Request } from 'express'

// import { signupSchema, signinSchema } from "../types/types";

export const signup = (req: Request, res: Response) => {
    
    return res.status(200).json({
        success: true,
        message: "Signup Successful"
    })
}

export const signin = (req: Request, res: Response) => {
    return res.status(200).json({
        success: true,
        message: "Signin Successful"
    })
}