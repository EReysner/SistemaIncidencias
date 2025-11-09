import { ref } from '@vue/reactivity';
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from '../api/usuarioApi';

export default {
  setup() {
    const usuarios = ref<any[]>([]);
    const newUsuario = ref({ Nombre: '', Email: '', TipoUsuario: '' });
    const loading = ref(false);

    const fetchUsuarios = async () => {
      loading.value = true;
      try {
        usuarios.value = await getUsuarios() as any[];
      } catch (error) {
        console.error('Error fetching usuarios:', error);
      } finally {
        loading.value = false;
      }
    };

    const addUsuario = async () => {
      try {
        await createUsuario(newUsuario.value);
        newUsuario.value = { Nombre: '', Email: '', TipoUsuario: '' };
        await fetchUsuarios();
      } catch (error) {
        console.error('Error adding usuario:', error);
      }
    };

    interface Usuario {
      Nombre: string;
      Email: string;
      TipoUsuario: string;
      id?: number;
    }

    const editUsuario = async (usuario: Usuario) => {
      try {
        if (usuario.id !== undefined) {
          await updateUsuario(usuario.id, usuario);
        } else {
          console.error('Error updating usuario: id is undefined');
        }
        await fetchUsuarios();
      } catch (error) {
        console.error('Error updating usuario:', error);
      }
    };

    const removeUsuario = async (usuarioId: number): Promise<void> => {
      try {
      await deleteUsuario(usuarioId);
      await fetchUsuarios();
      } catch (error) {
      console.error('Error deleting usuario:', error);
      }
    };

    fetchUsuarios();

    return {
      usuarios,
      newUsuario,
      loading,
      addUsuario,
      editUsuario,
      removeUsuario,
    };
  },
};