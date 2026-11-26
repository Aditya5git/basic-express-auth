import express from "express";
import type { Router } from "express";
import AuthentiatonController from "./controllers.js";  
import { restrictToAuthenticatedUser } from "./middlewares/auth-middlewares.js";

export const authRouter: Router = express.Router()

const authenticationController=new AuthentiatonController();

authRouter.post('/sign-up',authenticationController.handleSignup.bind(authenticationController))

authRouter.post('/sign-in',authenticationController.handleSignin.bind(authenticationController))

authRouter.get('/me',restrictToAuthenticatedUser(),authenticationController.handleMe.bind(authenticationController))