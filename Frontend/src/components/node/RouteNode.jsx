function RouteNode({ data }) {
  return (
    <div
      style={{
        background: "#2563eb",
        color: "white",
        padding: "12px",
        minWidth: "180px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      {data.label}
    </div>
  );
}
export default RouteNode;
