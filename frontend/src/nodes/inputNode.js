import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );

  const [inputType, setInputType] = useState(
    data?.inputType || "Text"
  );

  return (
    <BaseNode
      title="📥 Input"
      outputs={[{ id: `${id}-value` }]}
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
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            className="rounded-md border border-gray-600  px-3 py-2 text-black focus:border-indigo-500 focus:outline-none"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};