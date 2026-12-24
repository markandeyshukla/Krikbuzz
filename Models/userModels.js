import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name:{
        required:true,
        type:String
    },
    lastname:{
        type:String,
        required:true
    }
})
const UserModel=mongoose.model("User",UserSchema)
export default UserModel