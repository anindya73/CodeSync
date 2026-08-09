// File tree events. The REST API (file.routes.js) is the source of truth for
// persistence — these events just notify other room members that something
// changed so their file tree / editor stays in sync.

export const registerFileEvents = (io, socket) => {
  socket.on("file-created", ({ roomCode, file }) => {
    socket.to(roomCode).emit("file-created", { file });
  });

  socket.on("file-deleted", ({ roomCode, fileId }) => {
    socket.to(roomCode).emit("file-deleted", { fileId });
  });

  socket.on("file-renamed", ({ roomCode, fileId, name }) => {
    socket.to(roomCode).emit("file-renamed", { fileId, name });
  });

  // Broadcast which file a user currently has open (nice-to-have, used to
  // show "editing main.cpp" style presence per participant)
  socket.on("active-file-changed", ({ roomCode, fileId }) => {
    socket.to(roomCode).emit("active-file-changed", {
      fileId,
      user: socket.user,
    });
  });
};
