

import { pgTable,varchar ,uuid,text,timestamp} from "drizzle-orm/pg-core";



export const users=pgTable("users",{
    id:uuid("id").primaryKey().defaultRandom(),
    name:varchar('name',{length:255}).notNull(),
    email:varchar("email",{length:255}).unique(),
    passwordHash:text('password_hash'),
    createdAt: timestamp('created_at').defaultNow(),
})