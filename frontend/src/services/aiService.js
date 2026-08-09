import api from "./axios";

export const askAI = async ({ mode, code, language, question, provider }) => {
  const res = await api.post("/ai", { mode, code, language, question, provider });
  return res.data;
};
