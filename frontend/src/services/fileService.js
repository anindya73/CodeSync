import api from "./axios";

export const getRoomFiles = async (roomCode) => {
  const res = await api.get(`/files/${roomCode}`);
  return res.data;
};

export const createFile = async (roomCode, name) => {
  const res = await api.post(`/files/${roomCode}`, { name });
  return res.data;
};

export const updateFileContent = async (fileId, content) => {
  const res = await api.patch(`/files/item/${fileId}`, { content });
  return res.data;
};

export const renameFile = async (fileId, name) => {
  const res = await api.patch(`/files/item/${fileId}/rename`, { name });
  return res.data;
};

export const deleteFile = async (fileId) => {
  const res = await api.delete(`/files/item/${fileId}`);
  return res.data;
};
