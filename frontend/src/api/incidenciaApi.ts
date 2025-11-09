import axios from "axios";
import axiosInstance from "./axiosInstance";

const API_URL = "http://localhost:3001/api/incidencias";

export const getIncidencias = async () => {
  const response = await axiosInstance.get(API_URL);
  console.log("response", response);
  return response.data;
};

export const getIncidenciaById = async (id: number) => {
  const response = await axiosInstance.get(`${API_URL}/${id}`);
  return response.data;
};

export const createIncidencia = async (incidenciaData: any) => {
  try {
    console.log("Enviando datos de incidencia al backend:", incidenciaData);
    const response = await axiosInstance.post(API_URL, incidenciaData);
    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al crear incidencia:", error);
    if (error.response) {
      console.error("Error del servidor:", error.response.data);
      console.error("Código de estado:", error.response.status);
      console.error("Cabeceras:", error.response.headers);
      throw new Error(
        error.response.data.error || "Error desconocido del servidor"
      );
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
      throw new Error("No se pudo comunicar con el servidor");
    } else {
      console.error("Error de configuración de la solicitud:", error.message);
      throw new Error("Error al configurar la solicitud");
    }
  }
};

export const updateIncidencia = async (id: number, incidenciaData: any) => {
  const response = await axiosInstance.put(`${API_URL}/${id}`, incidenciaData);
  return response.data;
};

export const deleteIncidencia = async (id: number) => {
  const response = await axiosInstance.delete(`${API_URL}/${id}`);
  return response.data;
};

export const cambiarEstadoIncidencia = async (
  idIncidencia: number,
  estado: string,
  idTecnico?: number
) => {
  try {
    console.log(
      `Enviando petición PATCH a ${API_URL}/${idIncidencia}/estado con datos:`,
      { estado, idTecnico }
    );

    const response = await axios.patch(`${API_URL}/${idIncidencia}/estado`, {
      estado,
      idTecnico,
    });

    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al cambiar el estado de la incidencia:", error);
    if (error.response) {
      console.error("Datos del error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
    }
    throw error;
  }
};

export const cambiarTecnicoIncidencia = async (
  idIncidencia: number,
  idTecnico: number
) => {
  try {
    console.log(`cambiarTecnicoIncidencia`, { idIncidencia, idTecnico });
    console.log(
      `Enviando petición PATCH a ${API_URL}/${idIncidencia}/tecnico con datos:`,
      { idTecnico }
    );

    const response = await axios.patch(`${API_URL}/${idIncidencia}/tecnico`, {
      idTecnico,
    });

    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al cambiar el técnico de la incidencia:", error);
    if (error.response) {
      console.error("Datos del error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
    }
    throw error;
  }
};

export const cambiarPrioridadIncidencia = async (
  idIncidencia: number,
  prioridad: string
) => {
  try {
    console.log(
      `Enviando petición PATCH a ${API_URL}/${idIncidencia}/prioridad con datos:`,
      { prioridad }
    );

    const response = await axios.patch(`${API_URL}/${idIncidencia}/prioridad`, {
      prioridad,
    });

    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al cambiar la prioridad de la incidencia:", error);
    if (error.response) {
      console.error("Datos del error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
    }
    throw error;
  }
};

export const cambiarProblemaIncidencia = async (
  idIncidencia: number,
  idProblema: number
) => {
  try {
    console.log(
      `Enviando petición PATCH a ${API_URL}/${idIncidencia}/problema con datos:`,
      { idProblema }
    );

    const response = await axios.patch(`${API_URL}/${idIncidencia}/problema`, {
      idProblema,
    });

    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al cambiar el problema de la incidencia:", error);
    if (error.response) {
      console.error("Datos del error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
    }
    throw error;
  }
};

export const cambiarCategoriaIncidencia = async (
  idIncidencia: number,
  categoria: string
) => {
  try {
    console.log(
      `Enviando petición PATCH a ${API_URL}/${idIncidencia}/categoria con datos:`,
      { categoria }
    );

    const response = await axios.patch(`${API_URL}/${idIncidencia}/categoria`, {
      categoria,
    });

    console.log("Respuesta del servidor:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error al cambiar la categoría de la incidencia:", error);
    if (error.response) {
      console.error("Datos del error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error("No se recibió respuesta del servidor");
    }
    throw error;
  }
};
