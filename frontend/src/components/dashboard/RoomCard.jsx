import { Users, ArrowRight } from "lucide-react";

export default function RoomCard({ room }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-indigo-500 transition-all duration-300">
      <div className="flex justify-between">
        <div>
          <h3 className="text-xl font-semibold">{room.name}</h3>

          <p className="text-slate-400 mt-2">{room.language}</p>
        </div>

        <button className="text-indigo-400 hover:text-indigo-300">
          <ArrowRight />
        </button>
      </div>

      <div className="flex items-center gap-2 mt-5 text-slate-400">
        <Users size={18} />

        <span>{room.members} Members</span>
      </div>
    </div>
  );
}
