import jwt, { decode } from 'jsonwebtoken'
import type { NextFunction, Request, RequestHandler, Response } from "express";

type AuthRequest = Request & {
    user?: { id: string };
};

export const protectRoute = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            error: "Unauthorized User"
        });
    }

    try {
        // This portion not understood will rectify in future.
        const decoded = jwt.verify(token, process.env.JWT_SECRET || '')

        if (typeof decoded === 'string' || typeof decoded.id !== "string") {
            return res.status(401).json({
                error: "Invalid token type"
            })
        }

        req.user = { id: decoded.id };
    } catch (err) {
        return res.status(401).json({
            error: "Unauthorized"
        });
    }

    next();
}