import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

//ab schema jo define hai usko database pe push krna hoga na tables vables bnane padenge na
//isko kehte hai database migration
//basically database migration is the process of updating your database schema to match the changes made in your application code. It involves creating, modifying, or deleting tables, columns, and other database objects to ensure that the database structure aligns with the application's requirements.

//drizzle apko ek studio deta hai
