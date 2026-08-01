import { BaseNode } from "../components/BaseNode";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="🌐 API"
      inputs={[{ id: `${id}-request` }]}
      outputs={[{ id: `${id}-response` }]}
    >
      <p style={{ fontSize: 13 }}>Calls an external REST API.</p>
    </BaseNode>
  );
};