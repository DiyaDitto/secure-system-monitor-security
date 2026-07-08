function SystemCard({ title, value }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        width: "220px",
        margin: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default SystemCard;
