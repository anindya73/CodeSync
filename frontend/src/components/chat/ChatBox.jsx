import { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import { useParams } from "react-router-dom";

import { useChat } from "../../context/ChatContext";
import { useSocket } from "../../hooks/useSocket";
import { getRoomMessages } from "../../services/chatService";

export default function ChatBox() {
  const socket = useSocket();
  const { roomCode } = useParams();
  const { messages, setMessages } = useChat();
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Load persisted history when entering the room
  useEffect(() => {
    if (!roomCode) return;

    getRoomMessages(roomCode)
      .then(({ messages: history }) => setMessages(history))
      .catch(() => {});
  }, [roomCode, setMessages]);

  // Receive live messages (server broadcasts to everyone, including sender)
  useEffect(() => {
    if (!socket) return;

    const handleMessage = ({ message }) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("chat-message", handleMessage);
    return () => socket.off("chat-message", handleMessage);
  }, [socket, setMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim() || !socket) return;

    socket.emit("chat-message", { roomCode, text: text.trim() });
    setText("");
  };

  return (
    <div className="h-full flex flex-col bg-slate-900">
      <div className="border-b border-slate-800 px-4 py-3">
        <h2 className="text-white font-semibold">Chat</h2>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-3">
        {messages.length === 0 && (
          <p className="text-slate-500 text-sm">No messages yet...</p>
        )}

        {messages.map((msg) => {
          const mine = user && (msg.sender === user._id || msg.sender?._id === user._id);
          return (
            <div key={msg._id || `${msg.senderName}-${msg.createdAt}`}>
              <p className={`text-xs ${mine ? "text-emerald-400" : "text-indigo-400"}`}>
                {msg.senderName}
              </p>
              <div className="rounded bg-slate-800 p-2">{msg.text}</div>
              <p className="text-[10px] text-slate-500">
                {msg.createdAt
                  ? new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </p>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-800 p-3 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 rounded bg-slate-800 px-3 py-2 outline-none"
        />
        <button
          onClick={handleSend}
          className="rounded bg-indigo-600 px-4 hover:bg-indigo-500"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
