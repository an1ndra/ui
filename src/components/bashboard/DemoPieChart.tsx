import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DemoPieChart() {
  const data = {
    labels: ["Developers", "Designers", "Managers", "QA"],
    datasets: [
      {
        label: "Employees",
        data: [45, 25, 15, 15],
        backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#4BC0C0"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div style={{ width: "400px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Employee Distribution</h2>
      <Pie data={data} options={options} />
    </div>
  );
}
