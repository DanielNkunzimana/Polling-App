import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js"

import { Bar } from "react-chartjs-2"

// Register the required Chart.js components
// Without registering these, Chart.js will not know
// which chart types and scales are being used
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement
)

// ResultsChart component displays poll results using a bar chart
function ResultsChart({ poll }) {

  // Data configuration for the chart
  // This converts poll data into a format Chart.js understands
  const data = {

    // Labels represent the names of each poll option
    labels: poll.options.map(o => o.text),

    datasets: [
      {
        // Title of the dataset shown in the chart legend
        label: "Votes",

        // Extract the number of votes for each option
        data: poll.options.map(o => o.votes),

        // Color of the bars in the chart
        backgroundColor: "blue"
      }
    ]

  }

  // Render the bar chart using the prepared data
  return <Bar data={data} />

}

// Export the component so it can be used in other parts of the application
export default ResultsChart