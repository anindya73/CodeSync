import { getRoomMessagesService } from "../services/chat.service.js";

export const getRoomMessages = async (req, res, next) => {
  try {
    const messages = await getRoomMessagesService(req.params.roomCode);
    res.json({ success: true, messages });
  } catch (err) {
    next(err);
  }
};
