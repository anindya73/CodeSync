import RoomCard from "./RoomCard";
import { recentRooms } from "../../data/dashboardData";

export default function RecentRooms() {
  return (
    <section className="mt-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Recent Rooms</h2>

        <button className="text-indigo-400 hover:text-indigo-300">
          View All
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {recentRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
