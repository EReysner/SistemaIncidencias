import axiosInstance from './axiosInstance';

export const fetchDepartamentos = async () => {
  try {
    const response = await axiosInstance.get('/departamento');
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};