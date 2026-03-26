import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function SalesChart({ orders }) {

  const labels = orders.map((order, index) =>
    `Order ${index + 1}`
  );

  const revenueData = orders.map((order) => order.total);

  const data = {
    labels,
    datasets: [
      {
        label: "Revenue ₹",
        data: revenueData,
        backgroundColor: "#6f4e37"
      }
    ]
  };

  return (

    <div className="bg-white shadow-lg p-6 rounded-lg mt-10">

      <h2 className="text-xl font-bold mb-4">
        Revenue Chart
      </h2>

      <Bar data={data} />

    </div>

  );
}

export default SalesChart;