import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard({ setAuth }) {
  const [summary, setSummary] = useState({
    totalSales: 0,
    totalOrders: 0,
    inventoryCount: 0,
  });
  const [chartData, setChartData] = useState({});
  const [tableData, setTableData] = useState([]);

  // Simulate fetching data from API
  useEffect(() => {
    // Summary
    setSummary({
      totalSales: 120000,
      totalOrders: 320,
      inventoryCount: 450,
    });

    // Chart (Sales per month)
    setChartData({
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Sales",
          data: [20000, 15000, 25000, 30000, 12000, 18000],
          backgroundColor: "rgba(75, 192, 192, 0.6)",
        },
      ],
    });

    // Table
    setTableData([
      { date: "2025-11-01", product: "Product A", category: "Cat1", amount: 2000 },
      { date: "2025-11-02", product: "Product B", category: "Cat2", amount: 3500 },
      { date: "2025-11-03", product: "Product C", category: "Cat1", amount: 1500 },
      { date: "2025-11-04", product: "Product D", category: "Cat3", amount: 4000 },
      { date: "2025-11-05", product: "Product E", category: "Cat2", amount: 2200 },
    ]);
  }, []);

  return (
    <div style={{ padding: 50 }}>
      <h2>Dashboard</h2>

      {/* Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          setAuth(false);
        }}
        style={{ padding: 10, margin: "10px 0" }}
      >
        Logout
      </button>

      {/* Summary Cards */}
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        <div style={{ padding: 20, background: "#f0f0f0", flex: 1 }}>
          <h3>Total Sales</h3>
          <p>₹{summary.totalSales}</p>
        </div>
        <div style={{ padding: 20, background: "#f0f0f0", flex: 1 }}>
          <h3>Total Orders</h3>
          <p>{summary.totalOrders}</p>
        </div>
        <div style={{ padding: 20, background: "#f0f0f0", flex: 1 }}>
          <h3>Inventory Count</h3>
          <p>{summary.inventoryCount}</p>
        </div>
      </div>

      {/* Chart */}
      <div style={{ maxWidth: 700, marginBottom: 30 }}>
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>

      {/* Data Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Date</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Product</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Category</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.date}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.product}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.category}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>₹{row.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
