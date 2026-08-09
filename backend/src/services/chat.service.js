import Chat from "../models/chat.model.js";

export const saveMessageService = async ({ roomCode, sender, senderName, text }) => {
  return await Chat.create({ roomCode, sender, senderName, text });
};

export const getRoomMessagesService = async (roomCode, limit = 100) => {
  return await Chat.find({ roomCode })
    .sort({ createdAt: 1 })
    .limit(limit);
};
