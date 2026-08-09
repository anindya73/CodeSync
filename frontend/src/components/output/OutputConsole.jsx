import { Trash2 } from "lucide-react";
import { useEditor } from "../../context/EditorContext";
import { useEffect } from "react";

import { useSocket } from "../../hooks/useSocket";


export default function OutputConsole() {
  const { output, setOutput } = useEditor();
  const socket = useSocket();
  useEffect(() => {
    if (!socket) return;

    const handleOutput = ({ output }) => {
      setOutput(output);
      console.log("Received output:", output);
    };

    socket.on("output-change", handleOutput);

    return () => {
      socket.off("output-change", handleOutput);
    };
  }, [socket]);
  console.log("OutputConsole:", output);
  return (
    <div className="h-full bg-slate-950 border-t border-slate-800 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-white">Output Console</h2>

        <button
          onClick={() => setOutput("")}
          className="text-slate-400 hover:text-red-400 transition"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Output */}
      <div className="flex-1 overflow-auto p-4">
        <pre className="whitespace-pre-wrap break-words text-green-400 font-mono text-sm">
          {output || "No output yet..."}
        </pre>
      </div>
    </div>
  );
}
