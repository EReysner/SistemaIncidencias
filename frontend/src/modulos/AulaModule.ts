import { ref } from '@vue/reactivity';
import { getAulas, createAula, updateAula, deleteAula, getAulasPorEdificio } from '../api/aulaApi'

interface Aula {
  id: number;
  nombre: string;
  ID_edificio: number | null;
  encargado: string;
  descripcion: string;
}

export default function useAulaModule() {
  const aulas = ref<Aula[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const loadAulas = async () => {
    loading.value = true;
    error.value = null;
    try {
      aulas.value = await getAulas() as Aula[];
    } catch (err) {
      error.value = 'Error loading aulas: ' + (err as any).message;
    } finally {
      loading.value = false;
    }
  };

  const fetchAulasPorEdificio = async (idEdificio: number): Promise<void> => {
    loading.value = true;
    try {
      const aulasFiltradas = await getAulasPorEdificio(idEdificio) as Aula[];
      aulas.value.splice(0, aulas.value.length, ...aulasFiltradas); 
    } catch (err) {
      error.value = 'Error fetching aulas by edificio: ' + (err as any).message;
    } finally {
      loading.value = false;
    }
  };

  const addAula = async (newAula: Aula): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      await createAula(newAula);
      await loadAulas(); 
    } catch (err) {
      error.value = 'Error adding aula: ' + (err as any).message;
    } finally {
      loading.value = false;
    }
  };

  const editAula = async (updatedAula: Aula): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      await updateAula(updatedAula.id, updatedAula);
      await loadAulas(); 
    } catch (err) {
      error.value = 'Error updating aula: ' + (err as any).message;
    } finally {
      loading.value = false;
    }
  };

  const removeAula = async (id: number): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      await deleteAula(id);
      await loadAulas(); 
    } catch (err) {
      error.value = 'Error deleting aula: ' + (err as any).message;
    } finally {
      loading.value = false;
    }
  };

  return {
    aulas,
    loading,
    error,
    loadAulas,
    fetchAulasPorEdificio,
    addAula,
    editAula,
    removeAula,
  };
}