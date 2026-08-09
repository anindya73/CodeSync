import { useState } from "react";
import { Users, MessageSquare, Sparkles, History } from "lucide-react";

import { useParticipants } from "../../context/ParticipantsContext";
import ChatBox from "../chat/ChatBox";
import AIAssistant from "../ai/AIAssistant";
import VersionHistory from "../version/VersionHistory";

const TABS = [
  { id: "participants", label: "People", icon: Users },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "ai", label: "AI", icon: Sparkles },
  { id: "history", label: "History", icon: History },
];

export default function RightSidebar() {
  const { participants } = useParticipants();
  const [tab, setTab] = useState("chat");

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            title={label}
            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition
              ${tab === id ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-200"}`}
          >
            <Icon size={15} />
            <span className="hidden xl:inline">{label}</span>
            {id === "participants" && (
              <span className="text-[10px] text-slate-500">({participants.length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {tab === "participants" && (
          <div className="h-full overflow-auto p-4 space-y-2">
            {participants.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between rounded bg-slate-800 p-2"
              >
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-green-500" title="Online"></span>
              </div>
            ))}
            {participants.length === 0 && (
              <p className="text-slate-500 text-sm">No one else is here yet.</p>
            )}
          </div>
        )}

        {tab === "chat" && <ChatBox />}
        {tab === "ai" && <AIAssistant />}
        {tab === "history" && <VersionHistory />}
      </div>
    </div>
  );
}
