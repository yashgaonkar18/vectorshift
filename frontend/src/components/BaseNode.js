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
      {inputs?.map((input, index) => (
        <div
          key={input.id}
          className="absolute left-0 flex items-center"
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            transform: "translateY(-50%) translateX(-100%)",
          }}
        >
          <Handle type="target" position={Position.Left} id={input.id} />

          {input.label && (
            <span
              className="
          ml-2
          rounded-md
          border border-gray-600
          bg-gray-800
          px-2
          py-1
          text-xs
          text-gray-200
          whitespace-nowrap
        "
            >
              {input.label}
            </span>
          )}
        </div>
      ))}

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

      {outputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={{
            ...handleStyle,
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}
    </div>
  );
};
