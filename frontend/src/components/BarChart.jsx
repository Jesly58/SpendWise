import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function BarChartComponent({ chartData }) {

  const data = {

    labels: chartData.categoryData.map(
      item => item.category
    ),

    datasets: [
      {
        label: "Amount",

        data: chartData.categoryData.map(
          item => item.amount
        ),

        backgroundColor: "#36A2EB",
        borderColor: "#1E88E5",
        borderWidth: 1,
      },
    ],

  };

  return (

    <div className="card shadow">

      <div className="card-body">

        <h4>Category Spending</h4>

        <div style={{ height: "300px" }}>

          <Bar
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