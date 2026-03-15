import { useEffect, useState } from "react"

function AdminDashboard() {

  const [polls, setPolls] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/api/polls")
      .then(res => res.json())
      .then(data => setPolls(data))

  }, [])

  return (

    <div>

      <h2>Admin Dashboard</h2>

      <p>Total Polls: {polls.length}</p>

    </div>

  )

}

export default AdminDashboard
