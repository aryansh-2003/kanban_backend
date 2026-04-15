import dotenv from 'dotenv'
import http from 'http'
import connectDB from './db/index.js'
import app from "./app.js"; 
import { initSocket } from './socket/socket.js'



dotenv.config({
    path: '../.env'
})


const httpServer = http.createServer(app)
const port = 8000
 initSocket(httpServer)


connectDB()
.then(()=>{
        httpServer.on("error",(error)=>{
            console.log("ERR" , error)
            throw error
        })
    

    httpServer.listen(port,()=>{
        console.log(`App is listening on port ${port}`)
    })
})
.catch((error)=>{
    console.log("MONGO db connection failed!!!",error)
})























/*
import express from "express";


const app = express()

;(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error",(error)=>{
            console.log("ERRR:", error)
            throw error
        })

        app.listen(process.env.PORT,()=>{
            console.log(`APP is listening on port ${process.env.PORT}`)
        })


    } catch (error) {
        console.error("Error",error)
        throw error
    }
})()

*/