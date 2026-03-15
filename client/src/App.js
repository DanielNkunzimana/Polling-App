import { useEffect, useState } from "react"
import io from "socket.io-client"

import PollCard from "./components/PollCard"
import CreatePoll from "./components/CreatePoll"

const socket = io("http://localhost:5000")

function App() {

  const [polls, setPolls] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/api/polls")
      .then(res => res.json())
      .then(data => setPolls(data))

    socket.on("pollUpdated", (updatedPoll) => {

      setPolls(prev =>
        prev.map(p =>
          p._id === updatedPoll._id ? updatedPoll : p
        )
      )

    })

  }, [])

  return (

    <div style={{ padding: "40px" }}>

      <h1>Real-Time Polling App</h1>

      <CreatePoll />

      {polls.map(poll => (
        <PollCard key={poll._id} poll={poll} socket={socket}/>
      ))}

    </div>

  )

}

export default App
