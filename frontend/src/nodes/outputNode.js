import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  return (
    <BaseNode
      title="📤 Output"
      inputs={[{ id: `${id}-value` }]}
    >
      <div className="flex flex-col gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1">Name</span>
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            className="rounded-md border border-gray-600  px-3 py-2 text-black focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1">Type</span>
          <select
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
            className="rounded-md border border-gray-600  px-3 py-2 text-black focus:border-indigo-500 focus:outline-none"
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};