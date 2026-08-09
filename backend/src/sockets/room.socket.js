// Track live connections per room as roomCode -> Map(socketId -> user).
// Using socket.id as the key (not user._id) means a user with multiple tabs
// open only loses their spot in the room once *all* of their connections
// close — not the moment any single tab disconnects.
const roomConnections = new Map();

function getRoomUsers(roomCode) {
  const conns = roomConnections.get(roomCode);
  if (!conns) return [];

  // De-duplicate by user id for display (multiple tabs = one entry)
  const seen = new Map();
  for (const user of conns.values()) {
    seen.set(user._id, user);
  }
  return [...seen.values()];
}

export const registerRoomEvents = (io, socket) => {
  socket.on("join-room", ({ roomCode }) => {
    socket.join(roomCode);
    socket.data.roomCode = roomCode;

    if (!roomConnections.has(roomCode)) {
      roomConnections.set(roomCode, new Map());
    }

    const conns = roomConnections.get(roomCode);
    const wasAlreadyPresent = [...conns.values()].some((u) => u._id === socket.user._id);

    conns.set(socket.id, socket.user);

    io.to(roomCode).emit("participants-updated", getRoomUsers(roomCode));

    // Only announce "joined" the first time this user shows up in the room,
    // not on every extra tab they open
    if (!wasAlreadyPresent) {
      socket.to(roomCode).emit("user-joined", socket.user);
    }

    // Ask one of the existing users to send the latest code
    socket.to(roomCode).emit("request-code-sync", {
      targetSocketId: socket.id,
    });
  });

  const removeConnection = () => {
    const roomCode = socket.data.roomCode;
    if (!roomCode) return;

    const conns = roomConnections.get(roomCode);
    if (!conns || !conns.has(socket.id)) return;

    conns.delete(socket.id);

    const stillPresent = [...conns.values()].some((u) => u._id === socket.user._id);

    if (conns.size === 0) {
      roomConnections.delete(roomCode);
    }

    io.to(roomCode).emit("participants-updated", getRoomUsers(roomCode));

    // Only announce "left" once their last tab/connection is actually gone
    if (!stillPresent) {
      socket.to(roomCode).emit("user-left", socket.user);
    }
  };

  socket.on("leave-room", ({ roomCode }) => {
    socket.leave(roomCode);
    removeConnection();
  });

  socket.on("disconnect", () => {
    removeConnection();
  });
};
