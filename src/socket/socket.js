import { Server } from "socket.io"
import { addUsers, deleteUser ,checkUser} from "./workers.js"


let io
export function initSocket(server){
io = new Server(server,{
    cors:{
        origin: "*"
    }
})


io.on("connection",(socket) => {

    console.log("client connected",socket.id)

    socket.on("disconnect",(disconnection) =>{
        console.log("Disconnected")
        const activeUsers =  deleteUser(socket.id)
          if(activeUsers){
             io.emit("activeUsers", activeUsers)
         }
    })

    socket.on("connected", (data) => {
        console.log("connected",data)
         const activeUsers = addUsers(data)
         if(activeUsers){
             io.emit("activeUsers", activeUsers)
         }
    })

    socket.on("newWorkspace",(data) => {
        console.log(data)
        io.emit("newWorkspaceNotification",(data))
    })

    socket.on("cardMoved", (data) => {
        io.emit("newCardMove",data)
    })
    socket.on("sendActiveUsers",()=>{
        const activeUsers = addUsers()
        io.emit("activeUsers", activeUsers)
    })
        
     socket.on("newMessage", (message) =>{
      socket.broadcast.emit("textMessage", message)
    })

    socket.on("privateMessage",(data) => {
        const result = checkUser(data.userData?.username)
         if(result !== undefined){
            socket.to(result).emit("newPrivateMessage",{userData:data.userData,ownerData:data.ownerData,message:data.message})
         }
        console.log(data.ownerData)

    })
})

}