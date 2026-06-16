const dagre = require("dagre");

function graphBuilder(relationships) {
  const dagreGraph = new dagre.graphlib.Graph();

  dagreGraph.setDefaultEdgeLabel(() => ({}));

  // Important: Layout configuration
  dagreGraph.setGraph({
    rankdir: "LR", // Left → Right
    nodesep: 100, // Space between nodes
    ranksep: 250, // Space between columns
  });

  const nodes = [];
  const edges = [];

  const addedNodes = new Set();

  relationships.forEach((rel) => {
    const routeId = `route-${rel.route}`;
    const controllerId = `controller-${rel.controller}`;

    // Route Node
    if (!addedNodes.has(routeId)) {
      nodes.push({
        id: routeId,
        type: "route",
        data: {
          label: `${rel.method} ${rel.route}`,
        },
      });

      addedNodes.add(routeId);
    }

    // Controller Node
    if (!addedNodes.has(controllerId)) {
      nodes.push({
        id: controllerId,
        type: "controller",
        data: {
          label: rel.controller,
        },
      });

      addedNodes.add(controllerId);
    }

    // Route → Controller
    edges.push({
      id: `${routeId}-${controllerId}`,
      source: routeId,
      target: controllerId,
      animated: true,
    });

    // Controller → Models
    rel.models.forEach((model) => {
      const modelId = `model-${model}`;

      if (!addedNodes.has(modelId)) {
        nodes.push({
          id: modelId,
          type: "model",
          data: {
            label: model,
          },
        });

        addedNodes.add(modelId);
      }

      edges.push({
        id: `${controllerId}-${modelId}`,
        source: controllerId,
        target: modelId,
        animated: true,
      });
    });
  });

  // Register nodes with Dagre
  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, {
      width: 220,
      height: 80,
    });
  });

  // Register edges with Dagre
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  // Generate layout
  dagre.layout(dagreGraph);

  // Apply positions
  nodes.forEach((node) => {
    const position = dagreGraph.node(node.id);

    node.position = {
      x: position.x - 110,
      y: position.y - 40,
    };

    node.sourcePosition = "right";
    node.targetPosition = "left";
  });
  console.log("Nodes:", nodes.length);
  console.log("Edges:", edges.length);

  return {
    nodes,
    edges,
  };
}

module.exports = { graphBuilder };
