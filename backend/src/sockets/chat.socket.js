import { saveMessageService } from "../services/chat.service.js";

export const registerChatEvents = (io, socket) => {
  socket.on("chat-message", async ({ roomCode, text }) => {
    if (!text?.trim()) return;

    try {
      const saved = await saveMessageService({
        roomCode,
        sender: socket.user._id,
        senderName: socket.user.name,
        text: text.trim(),
      });

      const message = {
        _id: saved._id,
        sender: socket.user._id,
        senderName: socket.user.name,
        text: saved.text,
        createdAt: saved.createdAt,
      };

      // Broadcast to everyone in the room, including the sender,
      // so the message list always reflects what's persisted.
      io.to(roomCode).emit("chat-message", { message });
    } catch (err) {
      socket.emit("chat-error", { message: "Failed to send message" });
    }
  });

  socket.on("chat-typing", ({ roomCode, isTyping }) => {
    socket.to(roomCode).emit("chat-typing", {
      user: socket.user,
      isTyping,
    });
  });
};
