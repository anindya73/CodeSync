import { FileCode, FolderOpen, Plus, Trash2, Pencil } from "lucide-react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useFiles } from "../../context/FileContext";
import { useSocket } from "../../hooks/useSocket";

export default function FileExplorer() {
  const { roomCode } = useParams();
  const socket = useSocket();

  const {
    files,
    activeFileId,
    setActiveFileId,
    loading,
    loadFiles,
    addFile,
    removeFile,
    renameFileLocal,
    applyRemoteFileCreated,
    applyRemoteFileDeleted,
    applyRemoteFileRenamed,
  } = useFiles();

  useEffect(() => {
    if (roomCode) loadFiles(roomCode);
  }, [roomCode, loadFiles]);

  useEffect(() => {
    if (!socket) return;

    const onCreated = ({ file }) => applyRemoteFileCreated(file);
    const onDeleted = ({ fileId }) => applyRemoteFileDeleted(fileId);
    const onRenamed = ({ fileId, name }) => applyRemoteFileRenamed(fileId, name);

    socket.on("file-created", onCreated);
    socket.on("file-deleted", onDeleted);
    socket.on("file-renamed", onRenamed);

    return () => {
      socket.off("file-created", onCreated);
      socket.off("file-deleted", onDeleted);
      socket.off("file-renamed", onRenamed);
    };
  }, [socket, applyRemoteFileCreated, applyRemoteFileDeleted, applyRemoteFileRenamed]);

  const handleAdd = () => {
    const name = prompt("Enter file name (e.g. helper.cpp)");
    if (!name) return;

    if (files.some((f) => f.name === name.trim())) {
      alert("File already exists.");
      return;
    }

    addFile(roomCode, name.trim());
  };

  const handleDelete = (file) => {
    if (file.isEntry) {
      alert(`Cannot delete ${file.name}`);
      return;
    }
    if (!confirm(`Delete ${file.name}?`)) return;
    removeFile(roomCode, file._id);
  };

  const handleRename = (file) => {
    const name = prompt("Rename file", file.name);
    if (!name || name === file.name) return;
    renameFileLocal(roomCode, file._id, name.trim());
  };

  return (
    <div className="h-full bg-slate-900 flex flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 p-4">
        <div className="flex items-center gap-2">
          <FolderOpen size={18} />
          <span className="font-semibold">Project</span>
        </div>

        <button onClick={handleAdd} className="rounded p-1 hover:bg-slate-800">
          <Plus size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading && <p className="p-4 text-sm text-slate-500">Loading files...</p>}

        {!loading && files.length === 0 && (
          <p className="p-4 text-sm text-slate-500">No files yet.</p>
        )}

        {files.map((file) => (
          <div
            key={file._id}
            className={`group flex items-center justify-between px-4 py-2 cursor-pointer transition
            ${activeFileId === file._id ? "bg-indigo-600" : "hover:bg-slate-800"}`}
            onClick={() => setActiveFileId(file._id)}
          >
            <div className="flex items-center gap-2 truncate">
              <FileCode size={16} />
              <span className="truncate">{file.name}</span>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
              <Pencil
                size={14}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRename(file);
                }}
                className="hover:text-indigo-300"
              />
              {!file.isEntry && (
                <Trash2
                  size={14}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(file);
                  }}
                  className="hover:text-red-500"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
