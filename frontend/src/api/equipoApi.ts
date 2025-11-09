import axiosInstance from './axiosInstance';

const API_URL_COMPUTADORAS = '/equipos/computadoras';
const API_URL_PROYECTORES = '/equipos/proyectores';
const API_URL_IMPRESORAS = '/equipos/impresoras';

const API_URL = "http://localhost:3001/api/equipos";

export const getComputadoras = async (idEdificio?: string) => {
  const url = idEdificio ? `${API_URL_COMPUTADORAS}?idEdificio=${idEdificio}` : API_URL_COMPUTADORAS;
  const response = await axiosInstance.get(url);
  return response.data;
};

export const getComputadoraById = async (id: number) => {
  const response = await axiosInstance.get(`${API_URL_COMPUTADORAS}/${id}`);
  return response.data;
};

export const createComputadora = async (computadoraData: any) => {
  console.log('Data to create computadora:', computadoraData); 
  const response = await axiosInstance.post(`${API_URL}/computadoras`, computadoraData);
  return response.data;
};

export const updateComputadora = async (id: number, computadoraData: any) => {
  console.log('Data to update computadora:', computadoraData); 
  const response = await axiosInstance.put(`${API_URL_COMPUTADORAS}/${id}`, computadoraData);
  return response.data;
};

export const deleteComputadora = async (id: number) => {
  const response = await axiosInstance.delete(`${API_URL}/computadoras/${id}`);
  return response.data;
};

export const getComputadorasPorAula = async (idAula: number) => {
  const response = await axiosInstance.get(`${API_URL_COMPUTADORAS}?idAula=${idAula}`);
  return response.data;
};

export const getProyectores = async (idEdificio?: string) => {
  const url = idEdificio ? `${API_URL_PROYECTORES}?idEdificio=${idEdificio}` : API_URL_PROYECTORES;
  const response = await axiosInstance.get(url);
  return response.data;
};

export const getProyectorById = async (id: number) => {
  const response = await axiosInstance.get(`${API_URL_PROYECTORES}/${id}`);
  return response.data;
};

export const createProyector = async (proyectorData: any) => {
  console.log('Data to create Proyector:', proyectorData);
  const response = await axiosInstance.post(`${API_URL}/proyectores`, proyectorData);
  return response.data;
};

export const updateProyector = async (id: number, proyectorData: any) => {
  const response = await axiosInstance.put(`${API_URL_PROYECTORES}/${id}`, proyectorData);
  return response.data;
};

export const deleteProyector = async (id: number) => {
  const response = await axiosInstance.delete(`${API_URL}/proyectores/${id}`);
  return response.data;
};

export const getProyectoresPorAula = async (idAula: number) => {
  const response = await axiosInstance.get(`${API_URL_PROYECTORES}?idAula=${idAula}`);
  return response.data;
};

export const getImpresoras = async (idEdificio?: string) => {
  const url = idEdificio ? `${API_URL_IMPRESORAS}?idEdificio=${idEdificio}` : API_URL_IMPRESORAS;
  const response = await axiosInstance.get(url);
  return response.data;
};

export const getImpresoraById = async (id: number) => {
  const response = await axiosInstance.get(`${API_URL_IMPRESORAS}/${id}`);
  return response.data;
};


export const createImpresora = async (impresoraData: any) => {
  const response = await axiosInstance.post(`${API_URL}/impresoras`, impresoraData);
  return response.data;
};

export const updateImpresora = async (id: number, impresoraData: any) => {
  const response = await axiosInstance.put(`${API_URL_IMPRESORAS}/${id}`, impresoraData);
  return response.data;
};

export const deleteImpresora = async (id: number) => {
  const response = await axiosInstance.delete(`${API_URL}/impresoras/${id}`);
  return response.data;
};

export const getImpresorasPorAula = async (idAula: number) => {
  const response = await axiosInstance.get(`${API_URL_IMPRESORAS}?idAula=${idAula}`);
  return response.data;
};

export const deleteEquipo = async (tipo: string, id: number) => {
  try {
    const response = await axiosInstance.delete(`${API_URL}/${tipo}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al eliminar ${tipo}:`, error);
    throw error;
  }
};