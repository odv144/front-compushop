import { create } from 'zustand';

const guardarCarrito = (value) => {
  try {
    window.localStorage.setItem("producto", JSON.stringify(value, null, 2));
  } catch (error) {
    console.error(error);
  }
};

const cargarCarrito = () => {
  try {
    const recupero = window.localStorage.getItem("producto");
    if (recupero) {
      const parsed = JSON.parse(recupero);
      return Array.isArray(parsed) ? parsed.map(item => ({
        ...item,
        price: Number(item.price) || 0,
        unidades: Number(item.unidades) || 1,
      })) : [];
    }
  } catch (error) {
    console.error("Error parsing carrito from localStorage:", error);
  }
  return [];
};

const useCarritoStore = create((set, get) => ({
  listaCompras: cargarCarrito(),
  canPro: 0,
  cliente: {},

  buscarProducto: (id) => {
    const listaCompras = get().listaCompras;
    return listaCompras.find((item) => item.id == id);
  },

  productoExistente: (compra) => {
    const listaCompras = get().listaCompras;
    listaCompras.find((item) => item.id == compra.id)
      ? get().aumentarCantidad(compra.id)
      : get().agregarCompra(compra);
  },

  agregarCompra: (compra) => {
    compra.unidades = 1;
    set(state => {
      const newLista = [...state.listaCompras, compra];
      guardarCarrito(newLista);
      return { listaCompras: newLista, canPro: state.canPro + 1 };
    });
  },

  aumentarCantidad: (id) => {
    set(state => {
      const newLista = state.listaCompras.map((item) => {
        if (item.id == id) item.unidades++;
        return item;
      });
      guardarCarrito(newLista);
      return { listaCompras: newLista };
    });
  },

  disminuirCantidad: (id) => {
    set(state => {
      let newCanPro = state.canPro;
      const newLista = state.listaCompras.map((item) => {
        if (item.id == id && item.unidades > 1) {
          item.unidades--;
        } else if (item.id == id && item.unidades == 1) {
          newCanPro--;
          return null; // filter later
        }
        return item;
      }).filter(item => item !== null);
      guardarCarrito(newLista);
      return { listaCompras: newLista, canPro: newCanPro };
    });
  },

  eliminarCompra: (id) => {
    set(state => {
      const newLista = state.listaCompras.filter((compra) => compra.id !== id);
      guardarCarrito(newLista);
      return { listaCompras: newLista, canPro: state.canPro - 1 };
    });
  },

  vaciarCarrito: () => {
    set({ listaCompras: [], canPro: 0 });
    guardarCarrito([]);
  },

  setCliente: (cliente) => set({ cliente }),
}));

export default useCarritoStore;