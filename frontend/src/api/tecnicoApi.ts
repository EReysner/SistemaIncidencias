import axios from "./axiosInstance";

const API_URL = "http://localhost:3001/api/tecnicos";

export const getTecnicos = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getTecnicoById = async (id: number) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createTecnico = async (tecnico: any) => {
  const response = await axios.post(API_URL, tecnico);
  return response.data;
};

export const updateTecnico = async (id: number, tecnico: any) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, tecnico);
    console.log("response", response);
    return response.data;
  } catch (error: any) {
    console.log("Error updating tecnico: " + error.message);
    throw error;
  }
};

export const deleteTecnico = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    console.log("response", response);
    return response.data;
  } catch (error: any) {
    console.error("Error deleting tecnico:", error.message);
    throw error;
  }
};

export const getCalificacionTecnico = async (id: number) => {
  const response = await axios.get(`http://localhost:3001/api/tecnicos/calificacion/${id}`);
  return response.data.calificacion; 
};
