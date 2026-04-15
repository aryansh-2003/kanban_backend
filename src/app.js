import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import {Server} from "socket.io"
import  http from "http";


const app = express()


app.use(cors({
    origin: [process.env.CORS_ORIGIN ,"https://kanban-frontend-delta.vercel.app"],
    credentials: true
}))



app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended: true, limit:'16kb'}))
app.use(express.static("public"))
app.use(cookieParser())


// routes import
import userRouter from './routes/user.routes.js'
import cardrouter from './routes/card.routes.js'
import workspacerouter from './routes/workspace.routes.js'
import columnrouter from './routes/column.routes.js'
import boardrouter from './routes/board.routes.js'




//routes declaration 
app.use("/api/v1/users", userRouter)
app.use("/api/v1/workspace", workspacerouter)
app.use("/api/v1/board", boardrouter)
app.use("/api/v1/column", columnrouter)
app.use("/api/v1/card",cardrouter)


export default app