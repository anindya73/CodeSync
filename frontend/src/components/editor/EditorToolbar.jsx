import { Play, Save, Share2, Moon, Sun, Code2 } from "lucide-react";
import { useParams } from "react-router-dom";

import { useEditor } from "../../context/EditorContext";
import { useFiles } from "../../context/FileContext";
import { executeCode } from "../../services/executeService";
import { useSocket } from "../../hooks/useSocket";

const EXECUTABLE_LANGUAGES = ["cpp", "c", "java", "python", "javascript"];

export default function EditorToolbar() {
  const socket = useSocket();
  const { roomCode } = useParams();
  const { activeFile } = useFiles();

  const { theme, setTheme, setOutput, input, running, setRunning } = useEditor();

  const handleRun = async () => {
    if (!activeFile || !EXECUTABLE_LANGUAGES.includes(activeFile.language)) return;

    try {
      setRunning(true);
      setOutput("Compiling...");

      socket?.emit("output-change", { roomCode, output: "Compiling..." });

      const result = await executeCode({
        language: activeFile.language,
        code: activeFile.content,
        input,
      });

      const finalOutput = result.success
        ? result.output || "Program finished successfully."
        : result.error;

      setOutput(finalOutput);
      socket?.emit("output-change", { roomCode, output: finalOutput });
    } catch (err) {
      const error = err.response?.data?.error || err.message || "Execution Failed";
      setOutput(error);
      socket?.emit("output-change", { roomCode, output: error });
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="h-14 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-4">
      {/* Left */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
          <Code2 size={18} />
          <span>{activeFile?.name || "No file selected"}</span>
        </div>

        {activeFile && (
          <span className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs uppercase tracking-wide text-slate-400">
            {activeFile.language}
          </span>
        )}

        {/* Theme */}
        <button
          onClick={() => setTheme(theme === "vs-dark" ? "light" : "vs-dark")}
          className="flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm hover:bg-slate-700 transition"
        >
          {theme === "vs-dark" ? <Moon size={16} /> : <Sun size={16} />}
          {theme === "vs-dark" ? "Dark" : "Light"}
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2 hover:bg-slate-700 transition">
          <Save size={16} />
          Save
        </button>

        <button className="flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2 hover:bg-slate-700 transition">
          <Share2 size={16} />
          Share
        </button>

        <button
          onClick={handleRun}
          disabled={running || !activeFile || !EXECUTABLE_LANGUAGES.includes(activeFile.language)}
          className="flex items-center gap-2 rounded-md bg-green-600 px-5 py-2 font-medium hover:bg-green-500 disabled:bg-green-800 transition"
        >
          <Play size={16} />
          {running ? "Running..." : "Run"}
        </button>
      </div>
    </div>
  );
}
