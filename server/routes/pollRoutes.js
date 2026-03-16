// Import the Express framework
const express = require("express")

// Create a router object to define API routes
const router = express.Router()

// Import the poll controller which contains the logic for handling requests
const pollController = require("../controllers/pollController")

// Route to create a new poll
// This handles POST requests sent to /api/polls
// It calls the createPoll function from the pollController
router.post("/", pollController.createPoll)

// Route to get all polls
// This handles GET requests sent to /api/polls
// It calls the getPolls function from the pollController
router.get("/", pollController.getPolls)

// Export the router so it can be used in server.js
module.exports = router