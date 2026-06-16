function ControllerNode({ data }) {
  return (
    <div
      style={{
        background: "#f59e0b",
        color: "white",
        padding: "12px 16px",
        borderRadius: "12px",
        minWidth: "180px",
        textAlign: "center",
        fontWeight: "bold",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      ⚙️ {data.label}
    </div>
  );
}

export default ControllerNode;
