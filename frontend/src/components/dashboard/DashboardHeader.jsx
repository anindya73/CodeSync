import { Bell, Code2, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DashboardHeader() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    navigate("/login");
  }

  return (
    <header className="border-b border-slate-700 bg-slate-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Code2 className="text-indigo-500" size={30} />
          <h1 className="text-2xl font-bold text-white">CodeSync</h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <Bell
            className="text-slate-400 cursor-pointer hover:text-white"
            size={22}
          />

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
              <User size={18} />
            </div>

            <div>
              <p className="text-sm font-semibold">{user?.name}</p>

              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="text-red-400 hover:text-red-500"
          >
            <LogOut size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
