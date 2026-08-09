import { useState } from "react";
import { Sparkles, Bug, Gauge, ListChecks, Send, Loader2 } from "lucide-react";

import { useFiles } from "../../context/FileContext";
import { askAI } from "../../services/aiService";

const ACTIONS = [
  { mode: "explain", label: "Explain", icon: Sparkles },
  { mode: "bugs", label: "Find bugs", icon: Bug },
  { mode: "optimize", label: "Optimize", icon: Gauge },
  { mode: "testcases", label: "Test cases", icon: ListChecks },
];

export default function AIAssistant() {
  const { activeFile } = useFiles();
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState(null);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [question, setQuestion] = useState("");
  const [provider, setProvider] = useState("anthropic");

  const run = async (mode, extra = {}) => {
    if (!activeFile) return;

    setLoading(true);
    setActiveMode(mode);
    setError("");
    setReply("");

    try {
      const { reply } = await askAI({
        mode,
        code: activeFile.content,
        language: activeFile.language,
        provider,
        ...extra,
      });
      setReply(reply);
    } catch (err) {
      setError(err.response?.data?.message || "AI request failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = () => {
    if (!question.trim()) return;
    run("ask", { question: question.trim() });
    setQuestion("");
  };

  return (
    <div className="h-full flex flex-col bg-slate-900">
      <div className="border-b border-slate-800 px-4 py-3">
        <h2 className="text-white font-semibold">AI Assistant</h2>
        <p className="text-xs text-slate-500">
          {activeFile ? `Working on ${activeFile.name}` : "Select a file first"}
        </p>

        <div className="mt-2 flex gap-1">
          {["anthropic", "gemini"].map((p) => (
            <button
              key={p}
              onClick={() => setProvider(p)}
              className={`rounded-full px-2.5 py-1 text-[11px] capitalize transition
                ${provider === p ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3">
        {ACTIONS.map(({ mode, label, icon: Icon }) => (
          <button
            key={mode}
            onClick={() => run(mode)}
            disabled={loading || !activeFile}
            className={`flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm transition
              ${activeMode === mode ? "bg-indigo-600 border-indigo-500" : "bg-slate-800 hover:bg-slate-700"}
              disabled:opacity-50`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2">
        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Loader2 size={14} className="animate-spin" />
            Thinking...
          </div>
        )}

        {error && (
          <div className="rounded bg-red-950 border border-red-800 p-3 text-sm text-red-300 whitespace-pre-wrap">
            {error}
          </div>
        )}

        {!loading && reply && (
          <div className="rounded bg-slate-800 p-3 text-sm text-slate-200 whitespace-pre-wrap">
            {reply}
          </div>
        )}

        {!loading && !reply && !error && (
          <p className="text-slate-500 text-sm">
            Pick an action above, or ask a question about the current file below.
          </p>
        )}
      </div>

      <div className="border-t border-slate-800 p-3 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
          placeholder="Ask about this file..."
          className="flex-1 rounded bg-slate-800 px-3 py-2 outline-none text-sm"
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          className="rounded bg-indigo-600 px-3 hover:bg-indigo-500 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
