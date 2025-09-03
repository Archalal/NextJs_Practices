"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface User{
    id:string;
    name:string;
    email:string;
}

export interface AuthContextType{
    user:User|null
    isLoading:boolean
    register:(name:string,email:string,password:string)=>Promise<void>
    login:(email:string,password:string)=>Promise<void>;
    logout:()=>void
    error:string|null
}

const AuthContext=createContext<AuthContextType |undefined>(undefined)

export const useAuth=()=>{
    const context=useContext(AuthContext)
    if(context===undefined){
        throw new Error("useAuth must be inside AuthProvider")
    }
    return context
}

export const AuthProvider=({children}:{children:React.ReactNode})=>{
    const [user,setUser]=useState<User |null>(null)
    const [isLoading,setIsLoading]=useState(false)
    const [error,setError]=useState(null)
     const login=async(email:string,password:string)=>{
        setIsLoading(true)
       try{
         const response=await fetch('/api/auth/login',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({email,password})
        })
        
        const result = await response.json()
        
        if(!response.ok){
            setUser(null)
            setError(result.message ||"login faileed")
        } else {
            setUser(result.user)
        }

       }
       catch(error){
        setUser(null)
       } finally {
        setIsLoading(false)
       }
    }

     const register=async(name:string,email:string,password:string)=>{
        setIsLoading(true)
        try{
            const response= await fetch('/api/auth/register',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({name,email,password})
            })
            
            const result = await response.json()
            
            if(!response.ok){
                setUser(null)
            } else {
                setUser(result.user)
            }

        }catch(error){
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }
    
    const logout=()=>{
        setUser(null)
    }

    return(
        <AuthContext.Provider value={{user,isLoading,register,login,logout,error}}>
        {children}
        </AuthContext.Provider>
    )
}