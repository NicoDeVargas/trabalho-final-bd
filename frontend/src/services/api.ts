import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

// --- AUTENTICAÇÃO ---
export const loginUser = async (login: string, senha: string) => {
  const response = await api.post("/login", { login, senha });
  return response.data;
};

// --- CARDÁPIO ---
export const getMenuByDate = async (date: string) => {
  const response = await api.get(`/menu/${date}`);
  return response.data;
};

export const saveMenu = async (date: string, menuData: any) => {
  const response = await api.post("/menu", { date, ...menuData });
  return response.data;
};

// --- FINANCEIRO ---
export const rechargeBalance = async (
  userId: string | number,
  amount: number
) => {
  const response = await api.post("/recharge", { userId, amount });
  return response.data;
};

export const transferBalance = async (
  senderId: string | number,
  receiverCpf: string,
  amount: number
) => {
  const response = await api.post("/transfer", {
    senderId,
    receiverCpf,
    amount,
  });
  return response.data;
};

// --- ALIMENTOS ---
export const getFoods = async () => {
  const response = await api.get("/alimentos");
  return response.data;
};

export const createFood = async (foodData: any) => {
  const response = await api.post("/alimentos", foodData);
  return response.data;
};

export const deleteFood = async (id: number) => {
  const response = await api.delete(`/alimentos/${id}`);
  return response.data;
};

export default api;
