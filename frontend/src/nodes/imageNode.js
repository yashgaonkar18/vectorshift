import { BaseNode } from "../components/BaseNode";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      title="🖼️ Image"
      inputs={[
        { id: `${id}-image` },
      ]}
      outputs={[
        { id: `${id}-processed` },
      ]}
    >
      <p style={{ fontSize: 13 }}>
        Process or transform images.
      </p>
    </BaseNode>
  );
};