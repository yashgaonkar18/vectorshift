import { Handle, Position } from "reactflow";

const handleStyle = {
  width: 10,
  height: 10,
  background: "#6366F1",
};

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  width = 260,
  minHeight = 150,
}) => {
  return (
    <div
      style={{
        width,
        minHeight,
        background: "#1F2937",
        color: "white",
        borderRadius: 12,
        border: "1px solid #374151",
        padding: 12,
        boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        position: "relative",
      }}
    >
      {inputs.map((input, index) => {
  const top = `${((index + 1) * 100) / (inputs.length + 1)}%`;

  return (
    <div key={input.id}>
      {/* Handle */}
      <Handle
        type="target"
        position={Position.Left}
        id={input.id}
        style={{
          width: 10,
          height: 10,
          background: "#6366F1",
          border: "2px solid white",
          left: -6,
          top,
        }}
      />

      {/* Label */}
      {input.label && (
        <div
          style={{
            position: "absolute",
            left: -58,
            top,
            transform: "translateY(-50%)",
            minWidth: 45,
            textAlign: "right",
            pointerEvents: "none",
            fontSize: 12,
            color: "#E5E7EB",
            background: "#1F2937",
            padding: "3px 8px",
            borderRadius: 6,
            border: "1px solid #374151",
          }}
        >
          {input.label}
        </div>
      )}
    </div>
  );
})}

      <div
        style={{
          fontWeight: 700,
          marginBottom: 10,
          borderBottom: "1px solid #374151",
          paddingBottom: 6,
        }}
      >
        {title}
      </div>

      {children}

      {outputs.map((output, index) => {
  const top = `${((index + 1) * 100) / (outputs.length + 1)}%`;

  return (
    <Handle
      key={output.id}
      type="source"
      position={Position.Right}
      id={output.id}
      style={{
        width: 10,
        height: 10,
        background: "#6366F1",
        border: "2px solid white",
        right: -6,
        top,
      }}
    />
  );
})}
    </div>
  );
};
