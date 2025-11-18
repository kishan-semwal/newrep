export default function SalesTable({ sales }) {
  return (
    <table border="1" cellPadding="10" style={{ marginTop: 20 }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Product</th>
          <th>Category</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {sales.map((s) => (
          <tr key={s._id}>
            <td>{s.date}</td>
            <td>{s.product}</td>
            <td>{s.category}</td>
            <td>{s.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
