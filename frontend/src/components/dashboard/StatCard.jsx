export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-indigo-500 transition-all duration-300">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>

          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        <div className="bg-indigo-600 p-3 rounded-lg">{icon}</div>
      </div>
    </div>
  );
}
