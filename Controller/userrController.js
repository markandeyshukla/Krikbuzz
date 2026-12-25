import User from "../Models/userModels.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


export const userGet = async (req,res)=>{
    try{
         res.json({
            sucess:"true",
            message:"data retrieve"
         })
    }catch(e){
        res.json({
            sucess:"false",
            message:"something went wrong",
            data:e
        })
    }
}

export const registerUser=async (req,res)=>{
    try{
const {name,lastname,email,password}=req.body
if(name.length>1 || lastname.length>1 || email.length>1 || password.length>1){
    return res.status(400).json({
        message:"all field are required"
    })
}
const emailuser=email.toLowerCase().trim()
const hashpassword =await bcrypt.hash(password,6)
const existinguser= await User.findone({email:emailuser})
if(existinguser){
   return res.status(409).json({
        message:"user already exist"
    })
}
const user=await User.create({
name,
lastname,
email:emailuser,
password:hashpassword
})
res.status(201).json({
    success:true,
    message:"user registered",
    data:{
        name:user.name,
        lastname:user.lastname,
        email:user.email
    }
})
    }catch(e){
        return res.status(500).json({
            success:false,
            message:"something went wrong"
        })
    }
}

const jwtpassword="secretpassword"
export const loginUser =async (req,res)=>{
   try{
      const{email,password}=req.body
      if(email.length>0 || password.length>0){
        return res.status(401).json({
            message:"all field are required"
        })
      }
const emailuser= email.toLowerCase().trim()
      const findUser = await User.findOne({email:emailuser})
if(!findUser){
    return res.status(404).json({
        message:"user doesn't exist"
    })
}
      const isMatch = await bcrypt.compare(password,findUser.password) 
if(!isMatch){
    return res.status(401).json({
        message:"password didn't match"
    })
}
const token = jwt.sign({email:findUser.email},jwtpassword,{expiresIn:"1h"})
res.status(200).json({
    message:"login succesfull",
    token
})
   }catch(e){
    return res.status(401).json({
        success:false,
        message:"something went wrong"
    })
   }
} 