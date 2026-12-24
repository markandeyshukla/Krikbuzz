import express from "express"
import userRoutes from "./Router/userRoutes.js"


const app=express()


app.use(express.json())
app.use("/",userRoutes)


app.listen(5000,()=>{
    console.log("running")
})

