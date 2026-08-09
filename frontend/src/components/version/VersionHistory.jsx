import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { Save } from "lucide-react";
import toast from "react-hot-toast";

import { useFiles } from "../../context/FileContext";
import { useSocket } from "../../hooks/useSocket";
import * as versionService from "../../services/versionService";
import VersionCard from "./VersionCard";

export default function VersionHistory() {
  const { roomCode } = useParams();
  const socket = useSocket();
  const { activeFile, applyRemoteContent } = useFiles();

  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!activeFile) return;
    setLoading(true);
    try {
      const { versions } = await versionService.listVersions(activeFile._id);
      setVersions(versions);
    } catch {
      toast.error("Failed to load version history");
    } finally {
      setLoading(false);
    }
  }, [activeFile]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSaveVersion = async () => {
    if (!activeFile) return;
    const message = prompt("Describe this snapshot (optional)") || "";

    setSaving(true);
    try {
      await versionService.createVersion(activeFile._id, message);
      toast.success("Snapshot saved");
      load();
    } catch {
      toast.error("Failed to save snapshot");
    } finally {
      setSaving(false);
    }
  };

  const handleRestore = async (version) => {
    if (!confirm(`Restore ${version.fileName} to this snapshot?`)) return;

    try {
      const { file } = await versionService.restoreVersion(version._id);

      applyRemoteContent(file._id, file.content);
      socket?.emit("code-change", { roomCode, fileId: file._id, code: file.content });

      toast.success("Version restored");
      load();
    } catch {
      toast.error("Failed to restore version");
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900">
      <div className="border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div>
          <h2 className="text-white font-semibold">History</h2>
          <p className="text-xs text-slate-500">
            {activeFile ? activeFile.name : "Select a file first"}
          </p>
        </div>

        <button
          onClick={handleSaveVersion}
          disabled={!activeFile || saving}
          className="flex items-center gap-1 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium hover:bg-indigo-500 disabled:opacity-50"
        >
          <Save size={13} />
          Snapshot
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {loading && <p className="text-slate-500 text-sm">Loading...</p>}

        {!loading && versions.length === 0 && (
          <p className="text-slate-500 text-sm">
            No snapshots yet. Click "Snapshot" to save the current state of this file.
          </p>
        )}

        {versions.map((v) => (
          <VersionCard key={v._id} version={v} onRestore={handleRestore} />
        ))}
      </div>
    </div>
  );
}
