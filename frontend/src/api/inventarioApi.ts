import axios from "./axiosInstance";

const API_URL = "http://localhost:3001/api/inventario";

export const getInventarioCompleto = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getComponente = async (tipo: string, id: number) => {
  const response = await axios.get(`${API_URL}/${tipo}/${id}`);
  return response.data;
};

export const createComponente = async (tipo: string, componente: any) => {
  const response = await axios.post(`${API_URL}/${tipo}`, componente);
  return response.data;
};

export const updateComponente = async (
  tipo: string,
  id: number,
  componente: any
) => {
  const response = await axios.put(`${API_URL}/${tipo}/${id}`, componente);
  return response.data;
};

export const deleteComponente = async (tipo: string, id: number) => {
  const response = await axios.delete(`${API_URL}/${tipo}/${id}`);
  return response.data;
};

export const getComponenteAlmacen  = async (tipo: string) => {
  const response = await axios.get(`${API_URL}/${tipo}`);
  return response.data;
};
