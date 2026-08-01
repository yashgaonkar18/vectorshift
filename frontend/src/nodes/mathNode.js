import { BaseNode } from "../components/BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="➗ Math"
      inputs={[
        { id: `${id}-a` },
        { id: `${id}-b` },
      ]}
      outputs={[
        { id: `${id}-result` },
      ]}
    >
      <p style={{ fontSize: 13 }}>
        Performs mathematical operations.
      </p>
    </BaseNode>
  );
};