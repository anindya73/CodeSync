import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../common/Button";
import { createRoom } from "../../services/roomService";

export default function CreateRoomCard() {
  const navigate = useNavigate();

  const [roomCode, setRoomCode] = useState(generateRoomCode());
  const [loading, setLoading] = useState(false);

  function generateRoomCode() {
    return "CS-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  function regenerateCode() {
    setRoomCode(generateRoomCode());
  }

 async function handleCreateRoom() {
   try {
     setLoading(true);

     const response = await createRoom({
       roomCode,
     });

     toast.success("Room created successfully!");

     navigate(`/room/${response.room.roomCode}`);
   } catch (error) {
     console.error(error);

     toast.error(error.response?.data?.message || "Unable to create room");
   } finally {
     setLoading(false);
   }
 }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-8">
      <h2 className="text-3xl font-bold">Create Room</h2>

      <p className="text-slate-400 mt-2">
        Generate a unique room and invite your teammates.
      </p>

      <div className="mt-8">
        <label className="text-sm text-slate-400">Room Code</label>

        <div className="mt-2 flex">
          <input
            type="text"
            value={roomCode}
            readOnly
            className="flex-1 bg-slate-900 border border-slate-600 rounded-l-lg px-4 py-3 text-white outline-none"
          />

          <button
            onClick={regenerateCode}
            className="px-4 bg-slate-700 border border-l-0 border-slate-600 rounded-r-lg hover:bg-slate-600"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      <Button
        className="w-full mt-8 flex justify-center items-center gap-2"
        onClick={handleCreateRoom}
        disabled={loading}
      >
        <Plus size={18} />

        {loading ? "Creating..." : "Create Room"}
      </Button>
    </div>
  );
}
