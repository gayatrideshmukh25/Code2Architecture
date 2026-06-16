import { useState } from "react";
import UploadForm from "./components/UploadForm";
import ArchitectureGraph from "./components/ArchitectureGraph";

function App() {
  const [graph, setGraph] = useState({
    nodes: [],
    edges: [],
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#e2e8f0",
        padding: "20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Code To Architecture Visualizer
      </h1>

      <UploadForm setGraph={setGraph} />

      {graph.nodes.length > 0 && (
        <ArchitectureGraph nodes={graph.nodes} edges={graph.edges} />
      )}
    </div>
  );
}

export default App;
