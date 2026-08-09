import api from "./axios";

export const createRoom = async (roomData) => {
  const response = await api.post("/rooms", roomData);
  return response.data;
};

export const joinRoom = async (roomCode) => {
  const response = await api.get(`/rooms/${roomCode}`);
  return response.data;
};

export const getRecentRooms = async () => {
  const response = await api.get("/rooms/recent");
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await api.get("/rooms/dashboard");
  return response.data;
};
