import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function LineChartComponent({ chartData }) {

  const data = {

    labels: chartData.monthlyData.map(
      item => item.month
    ),

    datasets: [
      {
        label: "Overall Spending Trend",

        data: chartData.monthlyData.map(
          item => item.amount
        ),

        borderColor: "#4CAF50",

        backgroundColor: "rgba(76,175,80,0.2)",

        fill: true,

        tension: 0.4,
      },
    ],

  };

  return (

    <div className="card shadow">

      <div className="card-body">

        <h4>Monthly Spending Trend</h4>

        <div style={{ height: "300px" }}>

          <Line
            data={data}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />

        </div>

      </div>

    </div>

  );

}