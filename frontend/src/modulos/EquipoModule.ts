import { ref } from '@vue/reactivity';
import { getEquipos, createEquipo, updateEquipo, deleteEquipo, getEquiposPorEdificio } from '../api/equipoApi';

export default function useEquipoModule() {
    const equipos = ref<Equipo[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const fetchEquipos = async () => {
        loading.value = true;
        error.value = null;
        try {
            equipos.value = await getEquipos() as Equipo[];
        } catch (err) {
            error.value = 'Error fetching equipos: ' + (err as Error).message;
        } finally {
            loading.value = false;
        }
    };

    const fetchEquiposPorEdificio = async (idEdificio: number) => {
        loading.value = true;
        error.value = null;
        try {
            equipos.value = await getEquiposPorEdificio(idEdificio);
        } catch (err) {
            error.value = 'Error fetching equipos por edificio: ' + (err as Error).message;
        } finally {
            loading.value = false;
        }
    };
    

    interface Equipo {
        id: number;
        name: string;
    }

    const addEquipo = async (nuevoEquipo: Equipo): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await createEquipo(nuevoEquipo);
            await fetchEquipos();
        } catch (err) {
            error.value = 'Error adding equipo: ' + (err as Error).message;
        } finally {
            loading.value = false;
        }
    };

    interface EditEquipo {
        id: number;
        name: string;
    }

    const editEquipo = async (equipo: EditEquipo): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await updateEquipo(equipo.id, equipo);
            await fetchEquipos(); 
        } catch (err) {
            error.value = 'Error updating equipo: ' + (err as Error).message;
        } finally {
            loading.value = false;
        }
    };

    interface RemoveEquipo {
        equipoId: number;
    }

    const removeEquipo = async (equipoId: RemoveEquipo['equipoId']): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await deleteEquipo(equipoId);
            await fetchEquipos(); 
        } catch (err) {
            error.value = 'Error deleting equipo: ' + (err as Error).message;
        } finally {
            loading.value = false;
        }
    };

    return {
        equipos,
        loading,
        error,
        fetchEquipos,
        addEquipo,
        editEquipo,
        removeEquipo,
        fetchEquiposPorEdificio
    };
}