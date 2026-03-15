const Poll = require("../models/Poll")

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("User connected")

    socket.on("vote", async ({ pollId, optionIndex }) => {

      const poll = await Poll.findById(pollId)

      poll.options[optionIndex].votes += 1

      await poll.save()

      io.emit("pollUpdated", poll)

    })

  })

}
