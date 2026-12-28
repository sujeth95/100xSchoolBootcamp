import { Router } from "express";
import { signup, signin } from "../controller/users.controller";
const authRouter = Router();



authRouter.get("/signup", signup);
authRouter.get("/signin", signin);

export default authRouter;