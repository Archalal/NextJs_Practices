import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt"

export async function POST(request:NextRequest){
    try{
        const{email,password}=await request.json()
        
        const existingUser=await db.select().from(users).where(eq(users.email,email))
        console.log( existingUser)
        if(existingUser.length===0){
            return NextResponse.json({message:"user dont found please register"},{status:404})
        }
        const user=existingUser[0]
        console.log("hsjahjdhjksahd",user)
        if(!user.passwordHash){
            return NextResponse.json({message:"password where not given"},{status:400})
        }
        const passwordIsValid=await bcrypt.compare(password,user.passwordHash)
         console.log("hi",passwordIsValid)
        if(!passwordIsValid){
            return NextResponse.json({message:"password is incorrect"},{status:401})
        }
       
        return NextResponse.json({message:"login sucessfull",
            user:{
                id:user.id,
                name:user.name,   
                email:user.email

            }
        })

    }catch(error){
        return NextResponse.json({message:"Login failed"},{status:500})
    }
}