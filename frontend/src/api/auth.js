import axios from "axios";

const API = "http://localhost:5000/api";

export const signupUser = async (data) => {
  return await axios.post(`${API}/signup`, data);
};
