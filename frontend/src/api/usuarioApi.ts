import axios from "axios";
import axiosInstance from "./axiosInstance";

const API_URL = "/usuarios";

export const getUsuarios = async () => {
  try {
    const response = await axiosInstance.get(API_URL);
    console.log("response", response);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching usuarios: " + error.message);
  }
};

export const getUsuarioById = async (id: number) => {
  try {
    const response = await axiosInstance.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching usuario: " + error.message);
  }
};

export const createUsuario = async (usuario: any) => {
  try {
    const response = await axiosInstance.post(API_URL, usuario);
    return response.data;
  } catch (error) {
    throw new Error("Error creating usuario: " + error.message);
  }
};

export const updateUsuario = async (id: number, usuario: any) => {
  try {
    const response = await axiosInstance.put(`${API_URL}/${id}`, usuario);
    return response.data;
  } catch (error) {
    throw new Error("Error updating usuario: " + error.message);
  }
};

export const deleteUsuario = async (id: number) => {
  try {
    await axiosInstance.delete(`${API_URL}/${id}`);
  } catch (error) {
    throw new Error("Error deleting usuario: " + error.message);
  }
};
