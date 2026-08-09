import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardWelcome from "../components/dashboard/DashboardWelcome";
import CreateRoomCard from "../components/dashboard/CreateRoomCard";
import JoinRoomCard from "../components/dashboard/JoinRoomCard";
import Statistics from "../components/dashboard/Statistics";
import RecentRooms from "../components/dashboard/RecentRoom";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <DashboardWelcome />

        <div className="grid gap-6 lg:grid-cols-2 mt-8">
          <CreateRoomCard />
          <JoinRoomCard />
        </div>

        <Statistics />

        <RecentRooms />
      </main>
    </div>
  );
}
