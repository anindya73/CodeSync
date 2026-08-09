export default function Stats() {
  const stats = [
    { value: "1K+", label: "Developers" },
    { value: "10+", label: "Coding Rooms" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Collaboration" },
  ];

  return (
    <section className="py-20 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item) => (
          <div key={item.label}>
            <h2 className="text-4xl font-bold text-indigo-500">{item.value}</h2>
            <p className="mt-2 text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
