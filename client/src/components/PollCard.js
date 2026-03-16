import ResultsChart from "./ResultsChart"

// PollCard component displays a single poll with its options
// It also allows users to vote and see the results chart
function PollCard({ poll, socket }) {

  // Function that sends a vote to the server
  // The index represents which option the user selected
  const vote = (index) => {

    // Emit a "vote" event to the backend using Socket.io
    // This sends the poll ID and the selected option index
    socket.emit("vote", {
      pollId: poll._id,
      optionIndex: index
    })

  }

  // JSX that renders the poll card UI
  return (

    <div style={{ marginTop: "30px" }}>

      {/* Display the poll question */}
      <h3>{poll.question}</h3>

      {/* Loop through all poll options and create a button for each */}
      {poll.options.map((opt, i) => (

        <button
          key={i} // Unique key required by React when rendering lists
          onClick={() => vote(i)} // When clicked, send a vote for this option
        >
          {/* Display option text and the current number of votes */}
          {opt.text} ({opt.votes})
        </button>

      ))}

      {/* Display the results chart for this poll */}
      {/* The poll data is passed as a prop to the chart component */}
      <ResultsChart poll={poll} />

    </div>

  )

}

// Export the component so it can be used in other parts of the application
export default PollCard