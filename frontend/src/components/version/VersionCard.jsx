import { RotateCcw, Clock } from "lucide-react";

export default function VersionCard({ version, onRestore }) {
  return (
    <div className="rounded-lg bg-slate-800 p-3 space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-200">
          {version.createdByName || "Unknown"}
        </span>
        <span className="flex items-center gap-1 text-[10px] text-slate-500">
          <Clock size={11} />
          {new Date(version.createdAt).toLocaleString([], {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </span>
      </div>

      {version.message && (
        <p className="text-xs text-slate-400 italic">"{version.message}"</p>
      )}

      <button
        onClick={() => onRestore(version)}
        className="mt-1 flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
      >
        <RotateCcw size={12} />
        Restore this version
      </button>
    </div>
  );
}
