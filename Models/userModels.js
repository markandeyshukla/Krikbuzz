import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name:{
        trim:true,
        required:true,
        type:String
    },
    lastname:{
        trim:true,
        type:String,
        required:true
    },
    email:{
        trim:true,
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        trim:true,
        required:true,
        minlength:[8,"password must be minimum length of 8 digit"]
    }
})
const UserModel=mongoose.model("User",UserSchema)
export default UserModel