export const registerCursorEvents = (io, socket) => {
  // { roomCode, fileId, position: { lineNumber, column }, selection }
  socket.on("cursor-move", ({ roomCode, fileId, position, selection }) => {
    socket.to(roomCode).emit("cursor-move", {
      fileId,
      position,
      selection,
      user: socket.user,
    });
  });
};
