import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", // O endereço do seu backend
});

// Funções para facilitar o uso no resto do app
export const loginUser = async (login: string, senha: string) => {
  // Envia login e senha para o backend
  const response = await api.post("/login", { login, senha });
  return response.data;
};

export const getMenuByDate = async (date: string) => {
  const response = await api.get(`/menu/${date}`);
  return response.data;
};

export const rechargeBalance = async (userId: number, amount: number) => {
  const response = await api.post("/recharge", { userId, amount });
  return response.data;
};

export default api;
