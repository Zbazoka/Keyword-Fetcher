import React, { useState } from "react";
import ReactFlow, { addEdge, MiniMap, Controls, Background } from "react-flow-renderer";
import CanvasNode from "./CanvasNode";

const initialNodes = [];
const initialEdges = [];

const nodeTypes = { customNode: CanvasNode };

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const addNode = () => {
    const id = `node_${nodes.length}`;
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: "customNode",
        data: { label: `Canvas ${nodes.length + 1}`, prompt: "Nhập yêu cầu..." },
        position: { x: 50 + nodes.length * 20, y: 50 + nodes.length * 20 },
      },
    ]);
  };

  const onConnect = (params) => setEdges((eds) => addEdge(params, eds));

  return (
    <div style={{ width: "100%", height: "90vh" }}>
      <button onClick={addNode}>+ Canvas mới</button>
      <ReactFlow nodes={nodes} edges={edges} onConnect={onConnect} nodeTypes={nodeTypes} fitView>
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
