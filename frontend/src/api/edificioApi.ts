import axios from './axiosInstance';

const BASE_URL = 'http://localhost:3001/api/edificios';



export const getEdificioById = async (id:any) => {
    try {
        const response = await axios.get(`${BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching edificio: ' + error.message);
    }
};

export const getEdificios = async () => {
    const response = await axios.get(BASE_URL);
    return response.data;
};

export const createEdificio = async (edificio:any) => {
    const response = await axios.post(BASE_URL, edificio);
    return response.data;
};

export const updateEdificio = async (id:any, edificio:any) => {
    const response = await axios.put(`${BASE_URL}/${id}`, edificio);
    return response.data;
};

export const deleteEdificio = async (id:any) => {
    await axios.delete(`${BASE_URL}/${id}`);
};

export const fetchDepartamentos = async () => {
    try {
      const response = await axios.get('/departamento'); 
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };