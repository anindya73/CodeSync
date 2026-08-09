export const registerEditorEvents = (io, socket) => {
  // ---------------- Code Sync (per file) ----------------

  socket.on("code-change", ({ roomCode, fileId, code }) => {
    socket.to(roomCode).emit("code-change", { fileId, code });
  });

  // Ask room peers for the latest code of the active file when a new user joins
  socket.on("request-code-sync", ({ roomCode, fileId }) => {
    socket.to(roomCode).emit("request-code-sync", {
      targetSocketId: socket.id,
      fileId,
    });
  });

  socket.on("sync-code", ({ targetSocketId, fileId, code }) => {
    io.to(targetSocketId).emit("sync-code", { fileId, code });
  });

  // ---------------- Output Sync ----------------

  socket.on("output-change", ({ roomCode, output }) => {
    socket.to(roomCode).emit("output-change", { output });
  });
};
