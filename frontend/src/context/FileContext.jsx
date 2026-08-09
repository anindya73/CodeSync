import { createContext, useContext, useState, useRef, useCallback } from "react";
import toast from "react-hot-toast";

import { getSocket } from "../socket/socket";
import * as fileService from "../services/fileService";

const FileContext = createContext();

export const FileProvider = ({ children }) => {
  const [files, setFiles] = useState([]);
  const [activeFileId, setActiveFileId] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveTimers = useRef({}); // fileId -> timeout

  const activeFile = files.find((f) => f._id === activeFileId) || null;

  // ---------------- Load ----------------

  const loadFiles = useCallback(async (roomCode) => {
    setLoading(true);
    try {
      const { files: loaded } = await fileService.getRoomFiles(roomCode);
      setFiles(loaded);
      setActiveFileId((prev) => prev || loaded.find((f) => f.isEntry)?._id || loaded[0]?._id || null);
    } catch (err) {
      toast.error("Failed to load files");
    } finally {
      setLoading(false);
    }
  }, []);

  // ---------------- Create / Delete / Rename ----------------

  const addFile = useCallback(async (roomCode, name) => {
    try {
      const { file } = await fileService.createFile(roomCode, name);
      setFiles((prev) => [...prev, file]);
      setActiveFileId(file._id);

      getSocket()?.emit("file-created", { roomCode, file });
      return file;
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create file");
    }
  }, []);

  const removeFile = useCallback(async (roomCode, fileId) => {
    try {
      await fileService.deleteFile(fileId);
      setFiles((prev) => prev.filter((f) => f._id !== fileId));
      setActiveFileId((prev) => (prev === fileId ? null : prev));

      getSocket()?.emit("file-deleted", { roomCode, fileId });
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete file");
    }
  }, []);

  const renameFileLocal = useCallback(async (roomCode, fileId, name) => {
    try {
      const { file } = await fileService.renameFile(fileId, name);
      setFiles((prev) => prev.map((f) => (f._id === fileId ? file : f)));

      getSocket()?.emit("file-renamed", { roomCode, fileId, name: file.name });
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not rename file");
    }
  }, []);

  // ---------------- Content editing (local + remote) ----------------

  // Called by the editor as the local user types
  const updateFileContent = useCallback((fileId, content, { persist = true } = {}) => {
    setFiles((prev) => prev.map((f) => (f._id === fileId ? { ...f, content } : f)));

    if (!persist) return;

    clearTimeout(saveTimers.current[fileId]);
    saveTimers.current[fileId] = setTimeout(() => {
      fileService.updateFileContent(fileId, content).catch(() => {});
    }, 800);
  }, []);

  // Called when a remote socket event delivers new content for a file
  const applyRemoteContent = useCallback((fileId, content) => {
    setFiles((prev) => prev.map((f) => (f._id === fileId ? { ...f, content } : f)));
  }, []);

  const applyRemoteFileCreated = useCallback((file) => {
    setFiles((prev) => (prev.some((f) => f._id === file._id) ? prev : [...prev, file]));
  }, []);

  const applyRemoteFileDeleted = useCallback((fileId) => {
    setFiles((prev) => prev.filter((f) => f._id !== fileId));
    setActiveFileId((prev) => (prev === fileId ? null : prev));
  }, []);

  const applyRemoteFileRenamed = useCallback((fileId, name) => {
    setFiles((prev) => prev.map((f) => (f._id === fileId ? { ...f, name } : f)));
  }, []);

  const reset = useCallback(() => {
    setFiles([]);
    setActiveFileId(null);
  }, []);

  return (
    <FileContext.Provider
      value={{
        files,
        activeFile,
        activeFileId,
        setActiveFileId,
        loading,
        loadFiles,
        addFile,
        removeFile,
        renameFileLocal,
        updateFileContent,
        applyRemoteContent,
        applyRemoteFileCreated,
        applyRemoteFileDeleted,
        applyRemoteFileRenamed,
        reset,
      }}
    >
      {children}
    </FileContext.Provider>
  );
};

export const useFiles = () => useContext(FileContext);
