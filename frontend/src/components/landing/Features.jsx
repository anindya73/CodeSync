import {
  Users,
  Terminal,
  History,
  MessageCircle,
  Shield,
  Globe,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Users,
    title: "Real-Time Collaboration",
    description: "Code together with teammates instantly.",
    color: "text-indigo-500",
  },
  {
    icon: Terminal,
    title: " Compiler",
    description: "Run code directly in your browser.",
    color: "text-green-500",
  },
  {
    icon: MessageCircle,
    title: "Room Chat",
    description: "Discuss ideas while coding.",
    color: "text-cyan-500",
  },
  {
    icon: History,
    title: "Version History",
    description: "Restore previous versions anytime.",
    color: "text-pink-500",
  },
  {
    icon: Globe,
    title: "Multi-language",
    description: "Support for multiple programming languages.",
    color: "text-yellow-500",
  },
  {
    icon: Shield,
    title: "Secure Login",
    description: "JWT authentication keeps your rooms secure.",
    color: "text-red-500",
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">Everything You Need</h2>

        <p className="text-center text-slate-400 mt-4">
          A complete collaborative coding platform.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
