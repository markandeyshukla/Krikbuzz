import { userGet } from "../Controller/userrController.js";
import express from "express"
const routes=express.Router()

routes.get("/",userGet)
export default routes