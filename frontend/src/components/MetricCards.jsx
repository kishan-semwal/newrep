export default function MetricCards({ metrics }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div className="card">Total Sales: {metrics.totalSales}</div>
      <div className="card">Total Orders: {metrics.totalOrders}</div>
      <div className="card">Inventory Count: {metrics.inventoryCount}</div>
    </div>
  );
}
