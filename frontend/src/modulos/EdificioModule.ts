import { ref } from '@vue/reactivity';
import { getEdificios, createEdificio, updateEdificio, deleteEdificio } from '../api/edificioApi';

export default function useEdificioModule() {
    const edificios = ref<Edificio[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const loadEdificios = async () => {
        loading.value = true;
        error.value = null;
        try {
            edificios.value = await getEdificios() as Edificio[];
        } catch (err) {
            error.value = 'Error loading edificios: ' + (err as any).message;
        } finally {
            loading.value = false;
        }
    };

    interface Edificio {
        id: number;
        name: string;
    }

    const addEdificio = async (newEdificio: Edificio): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await createEdificio(newEdificio);
            await loadEdificios();
        } catch (err) {
            error.value = 'Error adding edificio: ' + (err as any).message;
        } finally {
            loading.value = false;
        }
    };

    interface UpdatedEdificio {
        id: number;
        name: string;
    }

    const editEdificio = async (updatedEdificio: UpdatedEdificio): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await updateEdificio(updatedEdificio.id, updatedEdificio);
            await loadEdificios();
        } catch (err) {
            error.value = 'Error updating edificio: ' + (err as any).message;
        } finally {
            loading.value = false;
        }
    };

    interface RemoveEdificio {
        id: number;
    }

    const removeEdificio = async (id: RemoveEdificio['id']): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await deleteEdificio(id);
            await loadEdificios(); 
        } catch (err) {
            error.value = 'Error deleting edificio: ' + (err as any).message;
        } finally {
            loading.value = false;
        }
    };

    return {
        edificios,
        loading,
        error,
        loadEdificios,
        addEdificio,
        editEdificio,
        removeEdificio,
    };
}