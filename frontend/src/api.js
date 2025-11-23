import axios from "axios";

export const generateOptions = async (prompt) => {
  const res = await axios.post("http://localhost:4000/api/generate-options", { prompt });
  return res.data.text;
};

export const generateFull = async (option) => {
  const res = await axios.post("http://localhost:4000/api/generate-full", { option });
  return res.data.text;
};
