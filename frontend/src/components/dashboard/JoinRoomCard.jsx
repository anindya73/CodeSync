import { useState } from "react";
import { LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../common/Button";

export default function JoinRoomCard() {
  const navigate = useNavigate();

  const [roomCode, setRoomCode] = useState("");

  function handleJoinRoom() {
    if (!roomCode.trim()) return;

    navigate(`/room/${roomCode}`);
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-8">
      <h2 className="text-3xl font-bold">Join Room</h2>

      <p className="text-slate-400 mt-2">
        Enter the room code shared by your teammate.
      </p>

      <div className="mt-8">
        <label className="text-sm text-slate-400">Room Code</label>

        <input
          type="text"
          placeholder="CS-ABC123"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
          className="
            mt-2
            w-full
            bg-slate-900
            border
            border-slate-600
            rounded-lg
            px-4
            py-3
            text-white
            outline-none
            focus:border-indigo-500
          "
        />
      </div>

      <Button
        className="w-full mt-8 flex justify-center items-center gap-2"
        onClick={handleJoinRoom}
      >
        <LogIn size={18} />
        Join Room
      </Button>
    </div>
  );
}
