import { ref } from '@vue/reactivity';
import { fetchDepartamentos} from '../api/departamentoApi';

export default function useDepartamento() {
    const departamentos = ref<any[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const loadDepartamentos = async () => {
        loading.value = true;
        error.value = null;
        try {
            departamentos.value = await fetchDepartamentos() as any[];
        } catch (err) {
            error.value = 'Error fetching departamentos';
        } finally {
            loading.value = false;
        }
    };



    return {
        departamentos,
        loading,
        error,
        loadDepartamentos,
    };
}