import { useState } from "react"

function CreatePoll() {

  const [question, setQuestion] = useState("")
  const [options, setOptions] = useState(["", ""])

  const createPoll = async () => {

    await fetch("http://localhost:5000/api/polls", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question,
        options
      })
    })

    window.location.reload()

  }

  const addOption = () => {
    if (options.length < 5) {
      setOptions([...options, ""])
    }
  }

  const removeOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index)
      setOptions(newOptions)
    }
  }

  const handleOptionChange = (value, index) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  return (

    <div>

      <h2>Create Poll</h2>

      <input
        placeholder="Poll Question"
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      {options.map((opt, i) => (

        <div key={i}>

          <input
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) =>
              handleOptionChange(e.target.value, i)
            }
          />

          {options.length > 2 && (
            <button onClick={() => removeOption(i)}>
              Remove
            </button>
          )}

        </div>

      ))}

      <br />

      <button onClick={addOption}>
        Add Option
      </button>

      <br /><br />

      <button onClick={createPoll}>
        Create Poll
      </button>

    </div>

  )

}

export default CreatePoll