import express from "express";
import type{Express} from 'express'
    import { appendFile } from "node:fs";


export function createApplication(): Express {
     const app=express()
    //middlewares
    app.use(express.json());

   //Routes
   app.get('/',(req,res)=>
   {
    return res.json({message: 'welcome to adityas auth service'})
})
     
    app.use('/auth',authRouter)

    return app 
}