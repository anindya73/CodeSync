import { useEditor } from "../../context/EditorContext";

export default function InputConsole() {
  const { input, setInput } = useEditor();

  return (
    <div className="h-full flex flex-col bg-slate-950 border-r border-slate-800">
      <div className="px-4 py-2 border-b border-slate-800">
        <h2 className="font-semibold text-white">Custom Input</h2>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter stdin..."
        className="flex-1 resize-none bg-slate-950 text-green-400 p-3 outline-none font-mono"
      />
    </div>
  );
}
