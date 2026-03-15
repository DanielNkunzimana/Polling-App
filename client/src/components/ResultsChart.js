import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js"

import { Bar } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement
)

function ResultsChart({ poll }) {

  const data = {

    labels: poll.options.map(o => o.text),

    datasets: [
      {
        label: "Votes",
        data: poll.options.map(o => o.votes),
        backgroundColor: "blue"
      }
    ]

  }

  return <Bar data={data} />

}

export default ResultsChart
