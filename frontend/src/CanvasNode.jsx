import React, { useState } from "react";
import { Handle, Position } from "react-flow-renderer";
import { generateOptions, generateFull } from "./api";

const CanvasNode = ({ data }) => {
  const [options, setOptions] = useState([]);
  const [result, setResult] = useState("");

  const runNode = async () => {
    const text = await generateOptions(data.prompt);
    const list = text.split(/\n(?=[A-D][.)])/);
    setOptions(list);
    setResult("");
  };

  const selectOption = async (option) => {
    const full = await generateFull(option);
    setResult(full);
  };

  return (
    <div style={{ padding: 10, borderRadius: 8, background: "#fefefe", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
      <Handle type="target" position={Position.Top} />
      <div><b>{data.label}</b></div>
      <textarea value={data.prompt} readOnly style={{ width: "100%", height: 60 }} />
      <button onClick={runNode}>▶ Tạo phương án</button>
      <div style={{ marginTop: 5 }}>
        {options.map((opt, idx) => (
          <button key={idx} onClick={() => selectOption(opt)} style={{ display: "block", margin: "2px 0" }}>
            {opt.substring(0, 35)}...
          </button>
        ))}
      </div>
      <div style={{ marginTop: 5, whiteSpace: "pre-wrap" }}>{result}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default CanvasNode;
