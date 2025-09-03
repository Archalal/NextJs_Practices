import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt"



export async function POST(request:NextRequest){
    try{
        const{name,email,password}=await request.json()
        console.log(name,email,password)
        const existingUser=await db.select().from (users). where(eq(users.email,email))
        if(existingUser.length>0){
            return NextResponse.json({messgae:"User alraedy registered"},{status:400})
        }else{
            const passwordHash=await bcrypt.hash(password,10)
            const newUser=await db.insert(users).values({
                name,
                email,
                passwordHash
            }).returning()
        console.log(newUser)
            const user=newUser[0]
            return NextResponse.json({message:`user registered sucessfully` ,user:{
                id:user.id,
                name:user.name,
                email:user.name
            }})
        }
        
    }
catch(error){
    return NextResponse.json({error:`Resigstration Failed :${error}`,},{status:500})
}
}