import { ref } from '@vue/reactivity';
import { getTecnicos, createTecnico, updateTecnico, deleteTecnico } from '../api/tecnicoApi';

export default function useTecnicoModule() {
    const tecnicos = ref<any[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const fetchTecnicos = async () => {
        loading.value = true;
        error.value = null;
        try {
            tecnicos.value = await getTecnicos() as any[];
        } catch (err) {
            error.value = 'Error fetching tecnicos';
        } finally {
            loading.value = false;
        }
    };

    interface Tecnico {
        id: number;
        name: string;
    }

    const addTecnico = async (tecnico: Tecnico): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await createTecnico(tecnico);
            await fetchTecnicos();
        } catch (err) {
            error.value = 'Error adding tecnico';
        } finally {
            loading.value = false;
        }
    };

    interface EditTecnico {
        id: number;
        name: string;
    }

    const editTecnico = async (tecnico: EditTecnico): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await updateTecnico(tecnico.id, tecnico);
            await fetchTecnicos();
        } catch (err) {
            error.value = 'Error updating tecnico';
        } finally {
            loading.value = false;
        }
    };

    interface RemoveTecnico {
        id: number;
    }

    const removeTecnico = async (id: RemoveTecnico['id']): Promise<void> => {
        loading.value = true;
        error.value = null;
        try {
            await deleteTecnico(id);
            await fetchTecnicos();
        } catch (err) {
            error.value = 'Error deleting tecnico';
        } finally {
            loading.value = false;
        }
    };

    return {
        tecnicos,
        loading,
        error,
        fetchTecnicos,
        addTecnico,
        editTecnico,
        removeTecnico,
    };
}