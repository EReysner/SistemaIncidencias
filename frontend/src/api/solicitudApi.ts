import axios from "axios";
import axiosInstance from "./axiosInstance";

const BASE_URL = "http://localhost:3001/api/solicitudes";

export const getSolicitudes = async () => {
  try {
    const response = await axiosInstance.get(BASE_URL);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching solicitudes: " + error.message);
  }
};

export const createSolicitud = async (solicitudData: any) => {
  try {
    console.log("Realizando solicitud POST a:", BASE_URL, "con datos:", solicitudData);
    const response = await axiosInstance.post(BASE_URL, solicitudData);
    return response.data;
  } catch (error) {
    throw new Error("Error creating solicitud: " + error.message);
  }
};

export const updateSolicitud = async (id: number, estado: any) => {
  try {
    console.log(`Realizando solicitud PUT a: ${BASE_URL}/${id} con datos:`, estado);
    const response = await axiosInstance.put(`${BASE_URL}/${id}`, estado);
    console.log("Respuesta de updateSolicitud:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error en updateSolicitud:", error.message);
    throw new Error("Error updateSolicitud: " + error.message);
  }
};

export const deleteSolicitud = async (id: number) => {
  try {
    console.log(`Realizando solicitud DELETE a: ${BASE_URL}/${id}`);
    await axiosInstance.delete(`${BASE_URL}/${id}`);
  } catch (error) {
    throw new Error("Error deleting solicitud: " + error.message);
  }
};
