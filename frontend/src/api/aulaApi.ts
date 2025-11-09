import axios from "axios";
import axiosInstance from "./axiosInstance";

const BASE_URL = "http://localhost:3001/api/aulas";

export const getAulas = async () => {
  try {
    const response = await axiosInstance.get(BASE_URL);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching aulas: " + error.message);
  }
};

export const getAulaById = async (id: number) => {
  try {
    const response = await axiosInstance.get(`${BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching aula: " + error.message);
  }
};

export const getAulasPorEdificio = async (
  idEdificio: number
): Promise<any[]> => {
  const response = await axiosInstance.get(
    `${BASE_URL}/porEdificio/${idEdificio}`
  );
  return response.data;
};

export const createAula = async (aulaData: any) => {
  try {
    const response = await axiosInstance.post(BASE_URL, aulaData);
    return response.data;
  } catch (error) {
    throw new Error("Error creating aula: " + error.message);
  }
};

export const updateAula = async (id: number, aulaData: any) => {
  try {
    console.log(`Realizando solicitud PUT a: ${BASE_URL}/${id} con datos:`, aulaData);
    const response = await axiosInstance.put(`${BASE_URL}/${id}`, aulaData);
    console.log("Respuesta de updateAula:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error en updateAula:", error.message);
    throw new Error("Error updating aula: " + error.message);
  }
};

export const deleteAula = async (id: number) => {
  try {
    await axiosInstance.delete(`${BASE_URL}/${id}`);
  } catch (error) {
    throw new Error("Error deleting aula: " + error.message);
  }
};
