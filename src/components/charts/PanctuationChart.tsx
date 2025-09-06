// ExampleChart.tsx
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);
import { BarElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
  labels: ["Math", "Science", "History", "Art"],
  datasets: [
    {
      label: "Student Scores",
      data: [88, 92, 75, 80],
      backgroundColor: "#0a174e"
    }
  ]
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const
    },
    title: {
      display: true,
      text: "Student Performance"
    }
  }
};

const PanctuationChart = () => {
  return <Bar data={data} options={options} />;
};

export default PanctuationChart;
