import { useStore } from "./store";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze pipeline.");
      }

      const result = await response.json();

      alert(`
Pipeline Analysis

Nodes : ${result.num_nodes}

Edges : ${result.num_edges}

Is DAG : ${result.is_dag ? "✅ Yes" : "❌ No"}
      `);
    } catch (err) {
      console.error(err);

      alert("Backend connection failed.");
    }
  };

  return (
    <div>
      <button
        onClick={handleSubmit}
        className="
        w-60
rounded-xl
bg-white
py-3
font-semibold
text-slate-900
transition
hover:bg-indigo-500
"
      >
        ⚡ Analyze Pipeline
      </button>
    </div>
  );
};
