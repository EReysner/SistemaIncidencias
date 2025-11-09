import axios from "axios";

const API_URL = "http://localhost:3001/api/problemas";


export async function crearProblema(problema: any) {
  console.log("Enviando problema al backend:", problema);
  const response = await axios.post(API_URL, problema);
  return response.data;
}

export async function obtenerProblemas() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function eliminarProblema(id: number) {
  return await axios.delete(`${API_URL}/${id}`);
}

export async function actualizarProblema(id: number, problema: any) {
  return await axios.put(`${API_URL}/${id}`, problema);
}

export async function obtenerProblemaPorId(id: number) {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
}