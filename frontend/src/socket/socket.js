import { io } from "socket.io-client";

let socket = null;
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn(socket));
}

export const connectSocket = (token) => {
  if (socket) return socket;

  socket = io("http://localhost:5000", {
    auth: { token },
    transports: ["websocket"],
  });

  notify();

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
  notify();
};

// Lets React components react to the socket being created/destroyed instead
// of only ever seeing whatever getSocket() returned at their first render.
export const onSocketChange = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
