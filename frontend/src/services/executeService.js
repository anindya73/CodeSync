import axios from "axios";

const API_URL = "http://localhost:5000/api/v1/execute";

export const executeCode = async ({ language, code, input = "" }) => {
  const response = await axios.post(API_URL, {
    language,
    code,
    input,
  });

  return response.data;
};
