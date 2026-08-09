import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

import AppRoutes from "./routes/AppRoutes";
import { connectSocket } from "./socket/socket";
import { ParticipantsProvider } from "./context/ParticipantsContext";
import { EditorProvider } from "./context/EditorContext";
import { ChatProvider } from "./context/ChatContext";
import { FileProvider } from "./context/FileContext";

function App() {
  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) return;

    const socket = connectSocket(token);

    socket.on("connect", () => {
      console.log("✅ Socket Connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error("❌ Socket Error:", err.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  return (
    <ParticipantsProvider>
      <EditorProvider>
        <FileProvider>
          <ChatProvider>
            <Toaster position="top-right" />
            <AppRoutes />
          </ChatProvider>
        </FileProvider>
      </EditorProvider>
    </ParticipantsProvider>
  );
}

export default App;
