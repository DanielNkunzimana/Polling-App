// Import the Poll model which represents the polls collection in MongoDB
const Poll = require("../models/Poll")

// Controller function to create a new poll
exports.createPoll = async (req, res) => {

  try {

    // Extract the question and options from the request body
    // These values are sent from the frontend when a user creates a poll
    const { question, options } = req.body

    // Create a new Poll document using the Poll model
    const poll = new Poll({

      // Store the poll question
      question,

      // Convert each option into an object with a text field
      // The votes field will start at 0 by default in the schema
      options: options.map(o => ({ text: o }))

    })

    // Save the new poll to the MongoDB database
    await poll.save()

    // Send the saved poll back to the client as a JSON response
    res.json(poll)

  } catch (error) {

    // If an error occurs, return a server error response
    res.status(500).json({ error: error.message })

  }

}

// Controller function to retrieve all polls from the database
exports.getPolls = async (req, res) => {

  // Find all poll documents in the MongoDB collection
  const polls = await Poll.find()

  // Send the list of polls back to the client
  res.json(polls)

}