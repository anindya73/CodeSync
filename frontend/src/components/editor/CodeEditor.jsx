import { useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { useParams } from "react-router-dom";
import { useSocket } from "../../hooks/useSocket";
import { useEditor } from "../../context/EditorContext";
import { useFiles } from "../../context/FileContext";

const CURSOR_COLORS = ["#f97316", "#22c55e", "#38bdf8", "#e879f9", "#facc15", "#f472b6"];

function colorForUser(id = "") {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return CURSOR_COLORS[Math.abs(hash) % CURSOR_COLORS.length];
}

export default function CodeEditor() {
  const { roomCode } = useParams();
  const socket = useSocket();
  const { theme } = useEditor();
  const { activeFile, activeFileId, updateFileContent, applyRemoteContent } = useFiles();

  const editorRef = useRef(null);
  const monacoRef = useRef(null);

  // Track the last content we applied *from* the network, per file, so we
  // can tell a genuine local keystroke apart from Monaco's own onChange
  // firing as a side effect of us programmatically updating `value`.
  // (A shared boolean flag races when a remote update and local typing land
  // close together — this doesn't, since it's a pure value comparison.)
  const lastRemoteContentRef = useRef({});

  // Keep the latest content/fileId available to socket callbacks
  const activeFileIdRef = useRef(activeFileId);
  const contentRef = useRef(activeFile?.content ?? "");
  useEffect(() => {
    activeFileIdRef.current = activeFileId;
    contentRef.current = activeFile?.content ?? "";
  }, [activeFileId, activeFile]);

  // Remote cursor decorations, keyed by socket/user id
  const decorationsRef = useRef({});

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
    monacoRef.current = monaco;

    editor.onDidChangeCursorPosition((e) => {
      if (!socket || !roomCode || !activeFileIdRef.current) return;

      socket.emit("cursor-move", {
        roomCode,
        fileId: activeFileIdRef.current,
        position: { lineNumber: e.position.lineNumber, column: e.position.column },
      });
    });
  }

  // ---------------- Remote code + cursor sync ----------------

  useEffect(() => {
    if (!socket) return;

    const handleCodeChange = ({ fileId, code }) => {
      lastRemoteContentRef.current[fileId] = code;
      applyRemoteContent(fileId, code);
    };

    const handleRequestCodeSync = ({ targetSocketId, fileId }) => {
      if (fileId !== activeFileIdRef.current) return;
      socket.emit("sync-code", {
        targetSocketId,
        fileId,
        code: contentRef.current,
      });
    };

    const handleSyncCode = ({ fileId, code }) => {
      lastRemoteContentRef.current[fileId] = code;
      applyRemoteContent(fileId, code);
    };

    const handleCursorMove = ({ fileId, position, user }) => {
      if (fileId !== activeFileIdRef.current) return;
      if (!editorRef.current || !monacoRef.current) return;

      const monaco = monacoRef.current;
      const color = colorForUser(user._id);
      const className = `remote-cursor-${user._id}`;

      // Inject a style for this user's cursor color once
      if (!document.getElementById(className)) {
        const style = document.createElement("style");
        style.id = className;
        style.innerHTML = `
          .${className} { border-left: 2px solid ${color}; }
          .${className}-label::after {
            content: "${user.name}";
            position: relative;
            top: -1.1em;
            background: ${color};
            color: #0f172a;
            font-size: 10px;
            font-weight: 600;
            padding: 0 4px;
            border-radius: 2px;
            white-space: nowrap;
          }
        `;
        document.head.appendChild(style);
      }

      const newDecorations = editorRef.current.deltaDecorations(
        decorationsRef.current[user._id] || [],
        [
          {
            range: new monaco.Range(
              position.lineNumber,
              position.column,
              position.lineNumber,
              position.column,
            ),
            options: {
              className,
              beforeContentClassName: `${className}-label`,
            },
          },
        ],
      );

      decorationsRef.current[user._id] = newDecorations;
    };

    socket.on("code-change", handleCodeChange);
    socket.on("request-code-sync", handleRequestCodeSync);
    socket.on("sync-code", handleSyncCode);
    socket.on("cursor-move", handleCursorMove);

    return () => {
      socket.off("code-change", handleCodeChange);
      socket.off("request-code-sync", handleRequestCodeSync);
      socket.off("sync-code", handleSyncCode);
      socket.off("cursor-move", handleCursorMove);
    };
  }, [socket, applyRemoteContent]);

  // Ask peers for the latest content whenever we switch to a file
  useEffect(() => {
    if (!socket || !roomCode || !activeFileId) return;
    socket.emit("request-code-sync", { roomCode, fileId: activeFileId });
    socket.emit("active-file-changed", { roomCode, fileId: activeFileId });
  }, [socket, roomCode, activeFileId]);

  // ---------------- Local typing ----------------

  const handleChange = (value = "") => {
    if (!activeFileId) return;

    updateFileContent(activeFileId, value);

    // This fires whenever Monaco's content changes, including the moment
    // right after we apply a remote update via the controlled `value` prop.
    // If the new value exactly matches the remote content we just applied
    // to this file, it's that echo — not a real local edit — so don't
    // bounce it back out over the socket.
    if (lastRemoteContentRef.current[activeFileId] === value) {
      return;
    }

    socket?.emit("code-change", {
      roomCode,
      fileId: activeFileId,
      code: value,
    });
  };

  if (!activeFile) {
    return (
      <div className="flex h-full items-center justify-center text-slate-500 text-sm">
        Select a file to start editing
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      path={activeFile.name}
      language={activeFile.language}
      theme={theme}
      value={activeFile.content}
      onMount={handleEditorDidMount}
      onChange={handleChange}
      options={{
        fontSize: 15,
        minimap: { enabled: false },
        automaticLayout: true,
        scrollBeyondLastLine: false,
      }}
    />
  );
}
