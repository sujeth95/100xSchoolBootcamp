import { Router } from "express";
import {signupAuth, signinAuth, allcourseAuth} from "../controller/auth.controller"
import { protectRoute } from "../middleware/auth";
const authRouter = Router();



authRouter.post("/signup", signupAuth);
authRouter.post("/signin", signinAuth);
authRouter.post('/getallcourses',protectRoute, allcourseAuth)

export default authRouter;