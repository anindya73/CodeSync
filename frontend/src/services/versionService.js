import api from "./axios";

export const listVersions = async (fileId) => {
  const res = await api.get(`/versions/${fileId}`);
  return res.data;
};

export const createVersion = async (fileId, message = "") => {
  const res = await api.post(`/versions/${fileId}`, { message });
  return res.data;
};

export const restoreVersion = async (versionId) => {
  const res = await api.post(`/versions/restore/${versionId}`);
  return res.data;
};
