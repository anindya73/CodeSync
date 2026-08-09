export default function FeatureCard({ icon: Icon, title, description, color }) {
  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-8">
      <Icon className={color} size={36} />

      <h3 className="mt-5 text-xl font-semibold">{title}</h3>

      <p className="mt-3 text-slate-400 leading-7">{description}</p>
    </div>
  );
}
