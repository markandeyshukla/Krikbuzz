import UserModel from "../Models/userModels.js";
import bcrypt from "bcrypt"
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
const {name,username,email,password}=req.body
if(name.length<1 || username.length<1 || email.length<1 || password.length<1){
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
username,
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

export const loginUser = (req,res)=>{
   try{
      const{email,password}=req.body
      if(email.length<0 || password.length<0){
        res.status(401).json({
            message:"all field are required"
        })
      }
const emailuser= email.toLowerCase().trim()
      const findUser= await UserModel.findOne({email:emailuser})
// const isMatch= await bcrypt.compare(password,findUser.emailuser)
   }catch(e){
    res.status(401).json({
        success:false,
        message:"something went wrong"
    })
   }
} 