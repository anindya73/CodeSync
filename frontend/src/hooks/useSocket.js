import { useEffect, useState } from "react";
import { getSocket, onSocketChange } from "../socket/socket";

// Reactive replacement for calling getSocket() directly during render.
// Components using this automatically re-render once the socket is created
// (or torn down on logout), instead of permanently capturing `null` if they
// happened to mount before App's connectSocket() call ran.
export function useSocket() {
  const [socket, setSocket] = useState(getSocket());

  useEffect(() => {
    return onSocketChange(setSocket);
  }, []);

  return socket;
}
