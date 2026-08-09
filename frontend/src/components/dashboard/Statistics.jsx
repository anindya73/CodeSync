import { FolderKanban, Users, Code2, PlayCircle } from "lucide-react";

import StatCard from "./StatCard";
import { stats } from "../../data/dashboardData";

const icons = {
  Rooms: <FolderKanban size={26} />,
  Projects: <Code2 size={26} />,
  Collaborations: <Users size={26} />,
  "Programs Run": <PlayCircle size={26} />,
};

export default function Statistics() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-6">Statistics</h2>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.id}
            title={item.title}
            value={item.value}
            icon={icons[item.title]}
          />
        ))}
      </div>
    </section>
  );
}
