import { db } from "@/lib/db";
import { projects } from "@/lib/schema";

import { NextRequest, NextResponse } from "next/server";





export async function POST(request:NextRequest){
    const{name,description,status,userId}=await request.json()

    try{
        const newProjects=await db.insert(projects).values({
            name:name,
            description:description,
            status:status,
            userId:userId
        }).returning()
        return NextResponse.json({message:"project add successfully",project:newProjects[0]})

    }catch(error){
      return  NextResponse.json({message:"project creation failed",error},{status:500})
    }

}


export async function GET(){
    try{
        const fetchProject=await db.select().from(projects)
        console.log("fetch",fetchProject)
        return NextResponse.json({projects:fetchProject},{status:200})

    }catch(error){
        return NextResponse.json({
            message:"failed to fetch all projects",error},
            {status:500}
        )
    }
}

