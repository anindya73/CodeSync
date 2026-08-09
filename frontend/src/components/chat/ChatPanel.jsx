export default function ChatPanel() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-lg font-semibold">Chat</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="bg-slate-800 rounded-lg p-2">
          Welcome to the room 👋
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <input
          type="text"
          placeholder="Type message..."
          className="w-full bg-slate-800 rounded-lg px-4 py-3 outline-none"
        />
      </div>
    </div>
  );
}
