// Import the Poll model to interact with the polls collection in MongoDB
const Poll = require("../models/Poll")

// Export a function that receives the Socket.io server instance
module.exports = (io) => {

  // Listen for new client connections
  io.on("connection", (socket) => {

    // Log a message in the server console when a user connects
    console.log("User connected")

    // Listen for a "vote" event sent from the frontend
    // The event contains the poll ID and the selected option index
    socket.on("vote", async ({ pollId, optionIndex }) => {

      // Find the poll in the MongoDB database using its ID
      const poll = await Poll.findById(pollId)

      // Increase the vote count for the selected option
      poll.options[optionIndex].votes += 1

      // Save the updated poll back to the database
      await poll.save()

      // Send the updated poll to all connected clients
      // This allows every user to see the new vote count instantly
      io.emit("pollUpdated", poll)

    })

  })

}