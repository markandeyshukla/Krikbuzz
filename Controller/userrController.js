import UserModel from "../Models/userModels.js";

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