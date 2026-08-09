import { Link } from "react-router-dom";
import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-6xl font-bold leading-tight">
            Collaborate
            <span className="text-indigo-500">.</span>
            <br />
            Code Together
            <span className="text-indigo-500">.</span>
          </h1>

          <p className="text-slate-400 text-lg mt-8 leading-8">
            CodeSync enables developers to collaborate in real time, compile
            code online, communicate through integrated chat, and maintain
            version history—all from one workspace.
          </p>

          <div className="flex gap-4 mt-10">
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>

            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </div>

        {/* Preview Card */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-700 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>

          <pre className="p-6 text-sm text-slate-300 overflow-x-auto">
            {`function greet(name){
  return "Hello " + name;
}

console.log(greet("Developer"));`}
          </pre>
        </div>
      </div>
    </section>
  );
}
