import { Copy, LogOut, Play } from "lucide-react";
import { useParams } from "react-router-dom";

export default function RoomHeader() {
  const { roomCode } = useParams();

  function copyRoomCode() {
    navigator.clipboard.writeText(roomCode);
    alert("Room code copied!");
  }

  return (
    <header className="h-17.5 border-b border-slate-800 flex items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-bold text-indigo-400">CodeSync</h1>

        <p className="text-sm text-slate-400">Room : {roomCode}</p>
      </div>

      <div className="flex gap-3">
        <button className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg flex items-center gap-2">
          <Play size={18} />
          Run
        </button>

        <button
          onClick={copyRoomCode}
          className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Copy size={18} />
          Copy
        </button>

        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2">
          <LogOut size={18} />
          Leave
        </button>
      </div>
    </header>
  );
}
