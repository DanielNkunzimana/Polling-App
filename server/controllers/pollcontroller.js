const Poll = require("../models/Poll")

exports.createPoll = async (req, res) => {

  try {

    const { question, options } = req.body

    const poll = new Poll({
      question,
      options: options.map(o => ({ text: o }))
    })

    await poll.save()

    res.json(poll)

  } catch (error) {

    res.status(500).json({ error: error.message })

  }

}

exports.getPolls = async (req, res) => {

  const polls = await Poll.find()

  res.json(polls)

}
