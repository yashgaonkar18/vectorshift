import { BaseNode } from "../components/BaseNode";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="⏳ Delay"
      inputs={[
        { id: `${id}-input` },
      ]}
      outputs={[
        { id: `${id}-output` },
      ]}
    >
      <p style={{ fontSize: 13 }}>
        Wait before forwarding data.
      </p>
    </BaseNode>
  );
};