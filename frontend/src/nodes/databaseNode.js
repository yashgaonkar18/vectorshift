import { BaseNode } from "../components/BaseNode";

export const DatabaseNode = ({ id }) => {
  return (
    <BaseNode
      title="🗄️ Database"
      inputs={[{ id: `${id}-query` }]}
      outputs={[{ id: `${id}-result` }]}
    >
      <p style={{ fontSize: 13 }}>
        Execute SQL/NoSQL queries.
      </p>
    </BaseNode>
  );
};