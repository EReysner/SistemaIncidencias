import { ref } from "vue";
import {
  getInventarioCompleto,
  getComponente,
  createComponente,
  updateComponente,
  deleteComponente,
} from "../api/inventarioApi";

export const useInventarioModule = () => {
  const inventario = ref<any>({
    computadora: [],
    proyector: [],
    impresora: [],
    almacenamiento: [],
    cpu: [],
    gpu: [],
    ram: [],
    fuente_poder: [],
    placa_madre: [],
  });

  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchInventarioCompleto = async () => {
    try {
      loading.value = true;
      error.value = null;
      const data = await getInventarioCompleto();

      if (data && typeof data === "object") {
        inventario.value = {
          computadora: data.computadora || [],
          proyector: data.proyector || [],
          impresora: data.impresora || [],
          almacenamiento: data.almacenamiento || [],
          cpu: data.cpu || [],
          gpu: data.gpu || [],
          ram: data.ram || [],
          fuente_poder: data.fuente_poder || [],
          placa_madre: data.placa_madre || [],
        };
      }
    } catch (err) {
      error.value = "Error al obtener el inventario";
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const obtenerComponentesComputadora = async (idComputadora: number) => {
    try {
      console.log("ID Computadora:", idComputadora);
      const computadora = inventario.value.computadora.find(
        (c: any) => c.ID_computadora === idComputadora
      );

      if (!computadora) {
        throw new Error("Computadora no encontrada");
      }

      const componentes: any = {
        almacenamiento: inventario.value.almacenamiento.find(
          (a: any) => a.ID_almacenamiento === computadora.ID_almacenamiento
        ),
        cpu: inventario.value.cpu.find(
          (c: any) => c.ID_cpu === computadora.ID_cpu
        ),
        gpu: inventario.value.gpu.find(
          (g: any) => g.ID_gpu === computadora.ID_gpu
        ),
        ram: inventario.value.ram.find(
          (r: any) => r.ID_ram === computadora.ID_ram
        ),
        fuente_poder: inventario.value.fuente_poder.find(
          (f: any) => f.ID_fuente_poder === computadora.ID_fuente_poder
        ),
        placa_madre: inventario.value.placa_madre.find(
          (p: any) => p.ID_placa_madre === computadora.ID_placa_madre
        ),
      };

      for (const [tipo, componente] of Object.entries(componentes)) {
        if (!componente) {
          console.error(`Componente ${tipo} no encontrado`);
        }
      }

      return componentes;
    } catch (err) {
      console.error("Error al obtener componentes:", err);
      throw err;
    }
  };


  const obtenerComponentesComputadoraEquipos = async (idComputadora: number) => {
    try {
      console.log("ID Computadora:", idComputadora);
      const computadora = inventario.value.computadora.find(
        (c: any) => c.ID_computadora === idComputadora
      );

      if (!computadora) {
        throw new Error("Computadora no encontrada");
      }

      const componentes: any = {
        almacenamiento: inventario.value.almacenamiento.find(
          (a: any) => a.ID_almacenamiento === computadora.ID_almacenamiento
        ),
        cpu: inventario.value.cpu.find(
          (c: any) => c.ID_cpu === computadora.ID_cpu
        ),
        gpu: inventario.value.gpu.find(
          (g: any) => g.ID_gpu === computadora.ID_gpu
        ),
        ram: inventario.value.ram.find(
          (r: any) => r.ID_ram === computadora.ID_ram
        ),
        fuente_poder: inventario.value.fuente_poder.find(
          (f: any) => f.ID_fuente_poder === computadora.ID_fuente_poder
        ),
        placa_madre: inventario.value.placa_madre.find(
          (p: any) => p.ID_placa_madre === computadora.ID_placa_madre
        ),
        sistema_operativo: computadora.SistemaOperativo || computadora.sistema_operativo || ''
      };

      for (const [tipo, componente] of Object.entries(componentes)) {
        if (!componente) {
          console.error(`Componente ${tipo} no encontrado`);
        }
      }

      return componentes;
    } catch (err) {
      console.error("Error al obtener componentes:", err);
      throw err;
    }
  };

  const agregarComponente = async (tipo: string, componente: any) => {
    try {
      loading.value = true;
      const nuevoComponente = await createComponente(tipo, componente);
      console.log("Nuevo componente agregado:", nuevoComponente);
      await fetchInventarioCompleto();
      return nuevoComponente;
    } catch (err) {
      error.value = `Error al agregar el componente ${tipo}`;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const actualizarComponente = async (
    tipo: string,
    id: number,
    componente: any
  ) => {
    try {
      loading.value = true;
      const componenteActualizado = await updateComponente(
        tipo,
        id,
        componente
      );
      await fetchInventarioCompleto(); 
      return componenteActualizado;
    } catch (err) {
      error.value = `Error al actualizar el componente ${tipo}`;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const eliminarComponente = async (tipo: string, id: number) => {
    try {
      loading.value = true;
      await deleteComponente(tipo, id);
      await fetchInventarioCompleto();
    } catch (err) {
      error.value = `Error al eliminar el componente ${tipo}`;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    inventario,
    loading,
    error,
    fetchInventarioCompleto,
    obtenerComponentesComputadora,
    agregarComponente,
    actualizarComponente,
    eliminarComponente,
    obtenerComponentesComputadoraEquipos
  };
};
