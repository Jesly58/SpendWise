import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function PieChartComponent({ chartData }) {

  const data = {
    labels: chartData.categoryData.map(
      item => item.category
    ),

    datasets: [
      {
        data: chartData.categoryData.map(
          item => item.amount
        ),

        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8BC34A",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (

    <div className="card shadow">

      <div className="card-body">

        <h4>Category Distribution</h4>

        <div style={{ height: "300px" }}>

          <Pie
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