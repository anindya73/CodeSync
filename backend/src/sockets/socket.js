import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { registerRoomEvents } from "./room.socket.js";
import { registerEditorEvents } from "./editor.socket.js";
import { registerChatEvents } from "./chat.socket.js";
import { registerCursorEvents } from "./cursor.socket.js";
import { registerFileEvents } from "./file.socket.js";

let io;

export const initializeSocket = (socketServer) => {
  io = socketServer;

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("Unauthorized"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id || decoded._id).select(
        "-password",
      );

      if (!user) {
        return next(new Error("User not found"));
      }

      socket.user = {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
      };

      next();
    } catch (err) {
      next(err);
    }
  });

  io.on("connection", (socket) => {
    console.log(`🟢 ${socket.user.name} connected`);

    registerRoomEvents(io, socket);
    registerEditorEvents(io, socket);
    registerChatEvents(io, socket);
    registerCursorEvents(io, socket);
    registerFileEvents(io, socket);

    socket.on("disconnect", () => {
      console.log(`🔴 ${socket.user.name} disconnected`);
    });
  });
};

export { io };
