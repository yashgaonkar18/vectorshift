import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  const components = [
    { type: "customInput", label: "Input", icon: "📥" },
    { type: "text", label: "Text", icon: "📝" },
    { type: "llm", label: "LLM", icon: "🤖" },
    { type: "customOutput", label: "Output", icon: "📤" },
    { type: "api", label: "API", icon: "🌐" },
    { type: "database", label: "Database", icon: "🗄️" },
    { type: "math", label: "Math", icon: "➗" },
    { type: "image", label: "Image", icon: "🖼️" },
    { type: "delay", label: "Delay", icon: "⏳" },
  ];

  return (
    <aside className="flex h-full w-80 flex-col border-r border-slate-200 bg-white text-slate-900 shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">
          Flow Builder
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Drag components onto the canvas to build your workflow.
        </p>
      </div>

      <div className="flex-1 px-5 py-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Components
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {components.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {components.map((component) => (
            <DraggableNode
              key={component.type}
              type={component.type}
              label={component.label}
              icon={component.icon}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};