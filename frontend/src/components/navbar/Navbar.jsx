import { Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../common/Button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Code2 size={30} className="text-indigo-500" />
          <span className="text-2xl font-bold text-white">CodeSync</span>
        </Link>

        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="outline">Login</Button>
          </Link>

          <Link to="/register">
            <Button>Register</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
