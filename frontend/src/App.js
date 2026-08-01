import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div className="flex h-screen bg-slate-950">
      <PipelineToolbar />

      <div className="flex flex-1 flex-col">
        <div className="flex-1">
          <PipelineUI />
        </div>

        <div className="bg-transparent p-4">
          <div className="flex justify-center">
            <SubmitButton />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;