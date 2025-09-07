"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


interface Project{
    id:string;
    name:string;
    description:string;
    status:string;
    userId:string;
}

interface ProjectInput{
    id?:string
    name:string;
    description:string;
    status:string;
    userId?:string
    
}

export interface UpdateProjectData extends Partial<ProjectInput>{
    id?:never
}

export const useProjectsFetch=()=>{
    return useQuery({
        queryKey:['projects'],
        queryFn:async():Promise<Project[]>=>{
            const response=await fetch('/api/project',{method:"GET"})
            if(!response.ok){
                throw new Error("Fetching projects went wrong")
            }else{
                const data = await response.json()
                console.log(data)
                // console.log(data)
                return data.projects
            }

        }
    })
}

export const useCreateProject=()=>{
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:async(data:ProjectInput):Promise<Project>=>{

            const response=await fetch('/api/project',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data)
            })
            if(!response.ok){
                throw new Error("Something went wrong while creating project")
            }else{
                return response.json()
            }

        },
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["projects"]})

        }
    })
}

export const useUpdateProject=()=>{
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:async({id,data}:{id:string,data:UpdateProjectData}):Promise<Project>=>{
            const response=await fetch(`/api/project/${id}`,{
                method:'PUT',
                headers:{
                    'Content-Type':"application/json"
                },
                body:JSON.stringify(data)
            })
            if(!response.ok){
                throw new Error('sometghing went wrong while updating projects')
            }
                else{
                    return response.json()
                }
            
            },
            onSuccess:()=>{
                queryClient.invalidateQueries({queryKey:['projects']})
            }
            

        
    })
}

export const useDeleteProject=()=>{
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:async(id:string):Promise<void>=>{
            const response=await fetch(`/api/project/${id}`,{
                method:'DELETE',
               
            })
            if(!response.ok){
                throw new Error('sometghing went wrong while updating projects')
            }
                
            
            },
            onSuccess:()=>{
                queryClient.invalidateQueries({queryKey:['projects']})
            }
            

        
    })
}

export const useFetchSingleProject=(id:string)=>{
    return useQuery({
        queryKey:['project', id],
        queryFn:async():Promise<Project>=>{

            const response=await fetch(`/api/project/${id}`,{
                method:'GET'
            })
          const data=await response.json()
         
            if(!response.ok){
                throw new Error("something went wrong")
            }
            return data.project

        }
    })
}