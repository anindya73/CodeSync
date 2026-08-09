import api from "./axios";

export const getRoomMessages = async (roomCode) => {
  const res = await api.get(`/chat/${roomCode}`);
  return res.data;
};
