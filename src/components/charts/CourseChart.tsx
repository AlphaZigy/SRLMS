import { Pie } from "react-chartjs-2";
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
  Filler,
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
  

export const CourseChart = () => {
  const data = {
    labels: ["Math", "Science", "English"],
    datasets: [
      {
        label: "Subjects",
        data: [30, 40, 30],
        backgroundColor: ["red", "green", "blue"],
      },
    ],
  };

  return <Pie data={data} />;
};
