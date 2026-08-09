import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useParticipants } from "../context/ParticipantsContext";
import { useFiles } from "../context/FileContext";
import RoomHeader from "../components/room/RoomHeader";
import FileExplorer from "../components/editor/FileExplorer";
import EditorToolbar from "../components/editor/EditorToolbar";
import CodeEditor from "../components/editor/CodeEditor";
import RightSidebar from "../components/sidebar/RightSidebar";
import OutputConsole from "../components/output/OutputConsole";
import InputConsole from "../components/console/InputConsole";

import { useSocket } from "../hooks/useSocket";
export default function Room() {
  const socket = useSocket();
  const { roomCode } = useParams();
  const { setParticipants } = useParticipants();
  const { reset } = useFiles();

  useEffect(() => {
    return () => reset();
  }, [roomCode, reset]);

useEffect(() => {
  if (!socket) return;

  const handleParticipantsUpdated = (users) => {
    setParticipants(users);
  };

  const joinRoom = () => socket.emit("join-room", { roomCode });

  socket.on("participants-updated", handleParticipantsUpdated);

  // Fires immediately if already connected, and again after every
  // reconnect (server restart, network blip, etc.) — not just the very
  // first connection — so the room is always rejoined automatically.
  socket.on("connect", joinRoom);
  if (socket.connected) joinRoom();

  return () => {
    socket.emit("leave-room", { roomCode });

    socket.off("participants-updated", handleParticipantsUpdated);
    socket.off("connect", joinRoom);
  };
}, [socket, roomCode, setParticipants]);

 
return (
  <div className="flex h-screen w-screen flex-col bg-slate-950 text-white">
    <RoomHeader />

    <div className="flex flex-1 overflow-hidden">
      {/* File Explorer */}
      <aside className="hidden lg:block w-64 border-r border-slate-800 bg-slate-900">
        <FileExplorer />
      </aside>

      {/* Editor */}
      <main className="flex flex-1 flex-col">
        <EditorToolbar />

        <div className="flex-1 overflow-hidden">
          <CodeEditor />
        </div>

        <div className="h-44 border-t border-slate-800 flex">
          <div className="w-72 border-r border-slate-800">
            <InputConsole />
          </div>
          <div className="flex-1">
            <OutputConsole />
          </div>
        </div>
      </main>

      {/* Right Sidebar */}
      <aside className="hidden xl:block w-80 border-l border-slate-800 bg-slate-900">
        <RightSidebar />
      </aside>
    </div>
  </div>
);
}
