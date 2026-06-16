import ReactFlow, { Background, Controls, MiniMap } from "reactflow";

import "reactflow/dist/style.css";

import RouteNode from "./node/RouteNode";
import ControllerNode from "./node/ControllerNode";
import ModelNode from "./node/ModelNode";

const nodeTypes = {
  route: RouteNode,
  controller: ControllerNode,
  model: ModelNode,
};

function ArchitectureGraph({ nodes, edges }) {
  return (
    <div
      style={{
        width: "100%",
        height: "90vh",
        background: "#f8fafc",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.5,
          includeHiddenNodes: true,
        }}
        defaultViewport={{
          x: 0,
          y: 0,
          zoom: 0.8,
        }}
      >
        <Background />
        <Controls />
        <MiniMap zoomable pannable />
      </ReactFlow>
    </div>
  );
}

export default ArchitectureGraph;
