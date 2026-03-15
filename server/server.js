const express = require("express")
const http = require("http")
const mongoose = require("mongoose")
const cors = require("cors")
const { Server } = require("socket.io")

const pollRoutes = require("./routes/pollRoutes")
const pollSocket = require("./sockets/pollSocket")

const app = express()
const server = http.createServer(app)

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/polling-app")

app.use("/api/polls", pollRoutes)

const io = new Server(server, {
  cors: {
    origin: "*"
  }
})

pollSocket(io)

server.listen(5000, () => {
  console.log("Server running on port 5000")
})