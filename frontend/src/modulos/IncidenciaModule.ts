import { ref } from '@vue/reactivity';
import { getIncidencias, createIncidencia, updateIncidencia, deleteIncidencia,cambiarEstadoIncidencia } from '../api/incidenciaApi';

export default function useIncidencia() {
    const incidencias = ref<any[]>([]);
    const loading = ref(false);
    const error = ref<unknown | null>(null);

    const fetchIncidencias = async () => {
        loading.value = true;
        try {
            incidencias.value = await getIncidencias() as any[];
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    interface Incidencia {
        id: number;
        title: string;
        description: string;
    }
    const updateIncidenciaStatus = async (id: number, estado: string, idTecnico?: number) => {
        loading.value = true;
        try {
            await cambiarEstadoIncidencia(id, estado, idTecnico);
            await fetchIncidencias();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const addIncidencia = async (incidencia: Incidencia) => {
        loading.value = true;
        try {
            await createIncidencia(incidencia);
            await fetchIncidencias();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const editIncidencia = async (id: number, incidencia: Incidencia) => {
        loading.value = true;
        try {
            await updateIncidencia(id, incidencia);
            await fetchIncidencias();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    const removeIncidencia = async (id: number) => {
        loading.value = true;
        try {
            await deleteIncidencia(id);
            await fetchIncidencias();
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    return {
        incidencias,
        loading,
        error,
        fetchIncidencias,
        addIncidencia,
        editIncidencia,
        removeIncidencia,
        updateIncidenciaStatus,
    };
}