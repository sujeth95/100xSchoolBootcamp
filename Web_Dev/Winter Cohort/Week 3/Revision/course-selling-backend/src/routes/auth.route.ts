import { Router } from "express";
import { signupAuth, signinAuth } from "../controller/auth.controller";

const CourseRouter = Router();

CourseRouter.get("/signup", signupAuth)
CourseRouter.get("/signin", signinAuth)

export default CourseRouter;