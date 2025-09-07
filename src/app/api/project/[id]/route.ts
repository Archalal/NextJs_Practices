import { db } from "@/lib/db";
import { projects } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const deletedProject = await db.delete(projects).where(eq(projects.id, id)).returning();
    return NextResponse.json({ message: "Project deleted successfully", project: deletedProject[0] });
  } catch (error) {
    return NextResponse.json({ message: "Failed to delete project", error }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { name, description, status, userId } = await request.json();
    const editedProject = await db.update(projects).set({
      name,
      description,
      status,
      userId
    }).where(eq(projects.id, id)).returning();
    return NextResponse.json({ message: "Project edited successfully", project: editedProject[0] });
  } catch (error) {
    return NextResponse.json({ message: "Failed to edit project", error }, { status: 500 });
  }
}

export async function GET(request:NextRequest,
  {params}:{params:{id:string}}

 
){
  try{
     const{id}=params;
   const singleProject=await db.select().from(projects).where(eq(projects.id,id))
   const project=singleProject[0]
   return NextResponse.json({project},{status:200})
  
  }
  catch(error){
    return NextResponse.json({message:"failed to fetch",error},{status:500})
  }
}