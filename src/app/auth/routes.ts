import express from "express";
import type { Router } from "express";
import AuthentiatonController from "./controllers.js";  

export const authRouter: Router = express.Router()

const authenticationController=new AuthentiatonController();

authRouter.post('/sign-up',authenticationController.handleSignup.bind(authenticationController))

authRouter.post('/sign-in',authenticationController.handleSignin.bind(authenticationController))

