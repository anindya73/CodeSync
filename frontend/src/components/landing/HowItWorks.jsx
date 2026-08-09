import { UserPlus, DoorOpen, Code2, Play } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
  },
  {
    icon: DoorOpen,
    title: "Create / Join Room",
  },
  {
    icon: Code2,
    title: "Code Together",
  },
  {
    icon: Play,
    title: "Run & Share",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">How It Works</h2>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center"
            >
              <step.icon size={40} className="text-indigo-500 mx-auto" />

              <h3 className="mt-6 text-xl font-semibold">
                {index + 1}. {step.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

