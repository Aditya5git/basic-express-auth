//we will define tables here
import { timestamp,pgTable, uuid,varchar,text,boolean } from "drizzle-orm/pg-core"



export const usersTable=pgTable('users',{
    id:uuid('id').primaryKey().defaultRandom(),
    //uuid ka conflict rate km hota hai 
    //isliye hum use karenge
    firstName:varchar('first_name',{length:45}).notNull(),
    lastName:varchar('last_name',{length:45}),
    email:varchar('email',{length:322}).notNull().unique(),
    emailVerified:boolean('email_verified').default(false).notNull(),
    password:varchar('passwor',{length:66}),
    salt:text('salt'),

    createdAt:timestamp('updated_at').$onUpdate(()=>new Date()),


    //mere application me use firstName bol but db ke andar use first_name bolna
})

//ORM - JS(camelCase) --Db snake_case