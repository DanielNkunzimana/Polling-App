import ResultsChart from "./ResultsChart"

function PollCard({ poll, socket }) {

  const vote = (index) => {

    socket.emit("vote", {
      pollId: poll._id,
      optionIndex: index
    })

  }

  return (

    <div style={{ marginTop: "30px" }}>

      <h3>{poll.question}</h3>

      {poll.options.map((opt, i) => (

        <button
          key={i}
          onClick={() => vote(i)}
        >
          {opt.text} ({opt.votes})
        </button>

      ))}

      <ResultsChart poll={poll} />

    </div>

  )

}

export default PollCard
