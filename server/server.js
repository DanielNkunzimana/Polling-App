// Import required libraries
const express = require("express")       // Express framework for building the API
const http = require("http")             // Node.js HTTP module (required for Socket.io)
const mongoose = require("mongoose")     // Mongoose for connecting to MongoDB
const cors = require("cors")             // Middleware to allow cross-origin requests
const { Server } = require("socket.io")  // Socket.io for real-time communication

// Import application routes and socket logic
const pollRoutes = require("./routes/pollRoutes")
const pollSocket = require("./sockets/pollSocket")

// Create an Express application
const app = express()

// Create an HTTP server using the Express app
// This allows Socket.io to attach to the same server
const server = http.createServer(app)

// Enable CORS so the React frontend (running on another port) can access the backend
app.use(cors())

// Middleware that allows the server to parse JSON request bodies
// This is necessary when the frontend sends data (like poll questions and options)
app.use(express.json())

// Connect to the MongoDB database called "polling-app"
// The database runs locally on the default MongoDB port
mongoose.connect("mongodb://127.0.0.1:27017/polling-app")

// Register API routes for poll-related requests
// Example endpoint: http://localhost:5000/api/polls
app.use("/api/polls", pollRoutes)

// Create a new Socket.io server attached to the HTTP server
const io = new Server(server, {
  cors: {
    origin: "*"   // Allow connections from any frontend origin
  }
})

// Initialize the socket logic for handling real-time poll voting
pollSocket(io)

// Start the backend server on port 5000
server.listen(5000, () => {
  console.log("Server running on port 5000")
})