import { Sparkles } from "lucide-react";

export default function DashboardWelcome() {
  const user = JSON.parse(localStorage.getItem("user"));

  const greeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <section className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-indigo-600 rounded-xl">
          <Sparkles className="text-white" size={24} />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white">
            {greeting()}, {user?.name || "Developer"} 👋
          </h2>

          <p className="text-slate-400 mt-1">
            Welcome back to CodeSync. Create a room, collaborate with your team,
            and write code together in real time.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
          <p className="text-sm text-slate-400">Quick Tip</p>
          <h3 className="text-white font-semibold mt-2">
            Share your room code with teammates to start collaborating
            instantly.
          </h3>
        </div>

        <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
          <p className="text-sm text-slate-400">Live Collaboration</p>
          <h3 className="text-white font-semibold mt-2">
            Edit code together with real-time synchronization.
          </h3>
        </div>

        <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
          <p className="text-sm text-slate-400">Supported Languages</p>
          <h3 className="text-white font-semibold mt-2">
            C • C++ • Java • Python • JavaScript
          </h3>
        </div>
      </div>
    </section>
  );
}
