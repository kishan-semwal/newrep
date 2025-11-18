import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function ChartComponent({ chart }) {
  return (
    <div style={{ width: "600px", marginTop: 20 }}>
      <Line
        data={{
          labels: chart.labels,
          datasets: [
            {
              label: "Sales",
              data: chart.data,
              borderWidth: 2,
            },
          ],
        }}
      />
    </div>
  );
}
