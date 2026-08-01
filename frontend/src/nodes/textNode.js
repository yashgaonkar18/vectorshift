import { useState, useEffect, useRef } from "react";
import { BaseNode } from "../components/BaseNode";
import { useUpdateNodeInternals } from "reactflow";

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const updateNodeInternals = useUpdateNodeInternals();

  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [text]);

  useEffect(() => {
  const matches = [...text.matchAll(VARIABLE_REGEX)];

  const uniqueVariables = [
    ...new Set(matches.map((m) => m[1])),
  ];

  setVariables(uniqueVariables);

  // Important!
  requestAnimationFrame(() => {
    updateNodeInternals(id);
  });
}, [text, id, updateNodeInternals]);

  useEffect(() => {
  console.log("Variables:", variables);
}, [variables]);

  const width = Math.min(
    Math.max(280, 280 + Math.floor(text.length / 20) * 10),
    450
  );

  return (
    <BaseNode
      title="📝 Text"
      width={width}
      minHeight={150}
      inputs={variables.map((variable) => ({
        id: `${id}-${variable}`,
        label: variable,
      }))}
      outputs={[
        {
          id: `${id}-output`,
          label: "Text",
        },
      ]}
    >
      <div className="flex flex-col gap-3">

        {/* Description */}
        <p className="m-0 text-xs text-gray-400">
          Create text and reference variables using{" "}
          <span className="font-mono text-indigo-400">
            {"{{variable}}"}
          </span>
        </p>

        {/* Text editor */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={text}
            rows={3}
            placeholder="Enter your text..."
            onChange={(e) => setText(e.target.value)}
            className="
              nodrag
              nowheel
              w-full
              min-h-[80px]
              rounded-lg
              border
              border-gray-600
              bg-gray-800
              px-3
              py-3
              text-sm
              leading-6
              text-gray-100
              outline-none
              transition
              placeholder:text-gray-500
              focus:border-indigo-500
              focus:ring-2
              focus:ring-indigo-500/20
            "
            style={{
              resize: "none",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          />

          <span className="absolute bottom-2 right-2 text-[10px] text-gray-500">
            {text.length}
          </span>
        </div>

        {variables.length > 0 && (
          <div>
            <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-500">
              Variables
            </div>

            <div className="flex flex-wrap gap-1.5">
              {variables.map((variable) => (
                <span
                  key={variable}
                  className="
                    rounded-md
                    border
                    border-indigo-500/30
                    bg-indigo-500/10
                    px-2
                    py-1
                    font-mono
                    text-[11px]
                    text-indigo-300
                  "
                >
                  {`{{${variable}}}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
};