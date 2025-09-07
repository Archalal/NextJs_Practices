

import { pgTable,varchar ,uuid,text,timestamp} from "drizzle-orm/pg-core";



export const users=pgTable("users",{
    id:uuid("id").primaryKey().defaultRandom(),
    name:varchar('name',{length:255}).notNull(),
    email:varchar("email",{length:255}).unique(),
    passwordHash:text('password_hash').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
})


export const projects=pgTable("projects",{
    id:uuid("id").primaryKey().defaultRandom(),
    name:varchar('name',{length:255}).notNull(),
    description:varchar('description',{length:500}).notNull(),
    status:varchar('status',{length:50}).notNull(),
    userId:uuid("user_id").references(()=>users.id).notNull(),
    createdAt:timestamp('created_at').defaultNow()

})