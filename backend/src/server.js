import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./config/db.js";
import { initializeSocket } from "./sockets/socket.js";

const PORT = process.env.PORT || 5000;

console.log(
  `🤖 AI Assistant config — provider: ${process.env.AI_PROVIDER || "anthropic"} | ` +
    `Anthropic model: ${process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6"} | ` +
    `Gemini model: ${process.env.GEMINI_MODEL || "gemini-3.6-flash"} | ` +
    `Anthropic key set: ${Boolean(process.env.ANTHROPIC_API_KEY)} | ` +
    `Gemini key set: ${Boolean(process.env.GEMINI_API_KEY)}`,
);

const httpServer = http.createServer(app);

export const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

connectDB()
  .then(() => {
    initializeSocket(io);
    

    httpServer.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
