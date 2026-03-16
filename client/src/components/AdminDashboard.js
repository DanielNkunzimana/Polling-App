import { useEffect, useState } from "react"

// AdminDashboard component displays basic statistics about polls
function AdminDashboard() {

  // React state that stores all polls retrieved from the backend
  // It starts as an empty array
  const [polls, setPolls] = useState([])

  // useEffect runs once when the component is first loaded
  // The empty dependency array [] means it will only run on component mount
  useEffect(() => {

    // Fetch poll data from the backend API
    fetch("http://localhost:5000/api/polls")

      // Convert the response from the server into JSON format
      .then(res => res.json())

      // Store the retrieved poll data into the React state
      // Updating state causes the component to re-render
      .then(data => setPolls(data))

  }, [])

  // JSX returned to render the Admin Dashboard UI
  return (

    <div>

      {/* Title of the Admin Dashboard */}
      <h2>Admin Dashboard</h2>

      {/* Display the total number of polls */}
      {/* polls.length counts the number of poll objects in the array */}
      <p>Total Polls: {polls.length}</p>

    </div>

  )

}

// Export the component so it can be imported and used in other files
export default AdminDashboard