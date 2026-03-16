import { useState } from "react"

// CreatePoll component allows users to create a new poll
function CreatePoll() {

  // State to store the poll question entered by the user
  const [question, setQuestion] = useState("")

  // State to store poll options
  // Starts with two empty options (minimum required)
  const [options, setOptions] = useState(["", ""])

  // Function that sends the poll data to the backend server
  const createPoll = async () => {

    // Send a POST request to the backend API
    await fetch("http://localhost:5000/api/polls", {
      method: "POST",
      headers: {
        // Specify that we are sending JSON data
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        // Convert the poll question and options into JSON format
        question,
        options
      })
    })

    // Reload the page so the new poll appears in the poll list
    window.location.reload()

  }

  // Function to add a new option input field
  const addOption = () => {

    // Limit the total number of options to 5
    if (options.length < 5) {

      // Spread operator (...) copies existing options
      // Then adds a new empty option
      setOptions([...options, ""])

    }

  }

  // Function to remove an option from the poll
  const removeOption = (index) => {

    // Ensure at least two options always remain
    if (options.length > 2) {

      // Filter removes the option at the given index
      const newOptions = options.filter((_, i) => i !== index)

      // Update the options state
      setOptions(newOptions)

    }

  }

  // Function to update the text of a specific option
  const handleOptionChange = (value, index) => {

    // Copy the existing options array
    const newOptions = [...options]

    // Replace the option at the specified index with the new value
    newOptions[index] = value

    // Update the state with the new options list
    setOptions(newOptions)

  }

  // JSX UI for creating a poll
  return (

    <div>

      {/* Title for the poll creation section */}
      <h2>Create Poll</h2>

      {/* Input field for the poll question */}
      <input
        placeholder="Poll Question"
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      {/* Loop through all options and generate input fields */}
      {options.map((opt, i) => (

        <div key={i}>

          {/* Input for each poll option */}
          <input
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) =>
              handleOptionChange(e.target.value, i)
            }
          />

          {/* Show remove button only if more than 2 options exist */}
          {options.length > 2 && (
            <button onClick={() => removeOption(i)}>
              Remove
            </button>
          )}

        </div>

      ))}

      <br />

      {/* Button to add another option */}
      <button onClick={addOption}>
        Add Option
      </button>

      <br /><br />

      {/* Button to submit the poll */}
      <button onClick={createPoll}>
        Create Poll
      </button>

    </div>

  )

}

// Export the component so it can be used in App.js
export default CreatePoll