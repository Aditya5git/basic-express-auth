import type{Request,Response} from 'express'
import {signupPayLoadModel, signinPayLoadModel} from './models.js'
import { db } from '../../db/index.js'
import { usersTable } from '../../db/schema.js';
import { randomBytes,createHmac } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { createUserToken } from './utils/token.js'

import type { userTokenPayload } from './utils/token.js'; 

class AuthentiatonController{
   public async handleSignup(req:Request,res:Response)
   {
     const validationResult= await signupPayLoadModel.safeParseAsync(req.body);
     if(!validationResult.success) return res.status(400).json({message:'body validation failed',error:validationResult.error.issues})

      const {firstName,lastName,email,password} = validationResult.data

      const userEmailResult=await db.select().from(usersTable).where(eq(usersTable.email,email))
      
      if(userEmailResult.length>0)
      {
         return res.status(400).json({error:'duplicate entry',message:`user with email ${email} already exists`})
      }
         //salt is just random strings jisse main uska password hash krunga and hr user ka apna hash hoga
         const salt=randomBytes(32).toString('hex')
         const hash=createHmac('sha256',salt).update(password).digest('hex')
         const [result]=await db.insert(usersTable).values({
            firstName,
            lastName,
            email,
            password:hash,
            salt
         }).returning({id:usersTable.id})
          
         return res.status(201).json({message:'user has been created successfully',data :{id:result?.id}})
      
   }
   public async handleSignin(req:Request,res:Response)
   {
      const validationResult= await signinPayLoadModel.safeParseAsync(req.body)

      if(!validationResult.success) return res.status(400).json({message:'body validation failed',error:validationResult.error.issues})

         const {email,password}=validationResult.data

         const [userSelect]=await db.select().from(usersTable).where(eq(usersTable.email,email)).limit(1)
         if(!userSelect || !userSelect.salt || !userSelect.password) {
            return res.status(401).json({message:'email or password is incorrect'})
         }

            const existingSalt=userSelect.salt
            const hash=createHmac('sha256',existingSalt).update(password).digest('hex')
            if(userSelect.password!==hash)
               return res.status(401).json({message:'email or password is incorrect'})

            //TODO:token banao
            
            const token=createUserToken({id:userSelect.id})

            return res.json({message:'Signin Success',data:{token:1}})
   }

   public async handleMe(req:Request,res:Response)
   {
      const {id}=req.user! as UserTokenPayload

      const [userResult]=await db.select().from(usersTable).where(eq(usersTable.id,id))

      return res.json({
         firstName:userResult?.firstName
         lastName:userResult?.lastName,
         email:userResult?.email
      })
   }
}


export default AuthentiatonController