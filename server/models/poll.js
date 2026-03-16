// Import mongoose which is used to interact with MongoDB
const mongoose = require("mongoose")

// Define the schema (structure) for a Poll document in MongoDB
const PollSchema = new mongoose.Schema({

  // The question of the poll
  question: {
    type: String,      // The question must be a string
    required: true     // This field is required when creating a poll
  },

  // Array containing all poll options
  options: [
    {
      // The text of the poll option (e.g., "JavaScript", "Python")
      text: String,

      // Number of votes received for this option
      votes: {
        type: Number,

        // Default vote count starts at 0 when the poll is created
        default: 0
      }
    }
  ],

  // Date when the poll was created
  createdAt: {
    type: Date,

    // Automatically set to the current date and time
    default: Date.now
  },

  // Optional expiration date for the poll
  // This can be used later to stop voting after a certain time
  expiresAt: Date

})

// Export the Poll model so it can be used in other parts of the backend
// This creates a MongoDB collection called "polls"
module.exports = mongoose.model("Poll", PollSchema)