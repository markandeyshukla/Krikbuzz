import { loginUser, registerUser, userGet } from "../Controller/userrController.js";
import express from "express"
const routes=express.Router()

routes.get("/",userGet)
routes.post("/signup",registerUser)
routes.post("/login",loginUser)
export default routes