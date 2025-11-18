import { useEffect, useState } from "react";
import API from "../api";
import MetricCards from "../components/MetricCards";
import ChartComponent from "../components/ChartComponent";
import SalesTable from "../components/SalesTable";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({});
  const [chart, setChart] = useState({ labels: [], data: [] });
  const [sales, setSales] = useState([]);

  useEffect(() => {
    API.get("data/metrics").then((res) => setMetrics(res.data));
    API.get("data/chart").then((res) => setChart(res.data));
    API.get("data/sales").then((res) => setSales(res.data));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Dashboard</h2>
      <MetricCards metrics={metrics} />
      <ChartComponent chart={chart} />
      <SalesTable sales={sales} />
    </div>
  );
}
