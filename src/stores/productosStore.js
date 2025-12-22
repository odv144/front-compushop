import { create } from 'zustand';

// const api = ' https://api.escuelajs.co/api/v1/products'  //requiere cambiar la imagen a images[0]
//const api = "https://fakestoreapi.com/products";
const api = "https://back-compushop.vercel.app/api/products";
//const api = "http://localhost:3000/api/products";

const useProductosStore = create((set) => ({
  productos: [],
  filters: {
    category: "electronics",
    price: 0,
  },

  fetchProductos: async () => {
    const response = await fetch(api);
    const data = await response.json();
    const processedData = data
      .filter(item => item && typeof item === 'object' && item.id) // Filtrar items válidos
      .map(item => ({
        ...item,
        price: Number(item.price) || 0,
        count: Number(item.count) || 0,
        image: item.images?.[0] || item.image || '',
        title: Array.isArray(item.title) ? item.title.join(' ') : String(item.title || ''),
        description: Array.isArray(item.description) ? item.description.join(' ') : String(item.description || ''),
        category: Array.isArray(item.category) ? item.category.join(', ') : String(item.category || ''),
      }));
    set({ productos: processedData });
  },

  createProducto: async (pro) => {
    console.log(`Body:${JSON.stringify(pro)}`);
    const response = await fetch(`${api}/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify(pro),
    });
    const newProducto = await response.json();
    console.log("Nuevo Producto Creado:", newProducto);
    const processedProducto = {
      ...newProducto,
      price: Number(newProducto.price) || 0,
      count: Number(newProducto.count) || 0,
    };
    set(state => ({ productos: [...state.productos, processedProducto] }));
  },

  deleteProducto: async (id) => {
    try {
      const response = await fetch(`${api}/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
      });
      console.log(`Delete response: ${response.status} ${response.statusText}`);
      if (response.ok) {
        set(state => ({ productos: state.productos.filter(p => p.id !== id) }));
      } else {
        console.error("Error deleting product:", response.status, response.statusText);
        // Opcional: mostrar alerta al usuario
        alert("No se pudo eliminar el producto. Verifica tus permisos.");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Error de conexión al eliminar el producto.");
    }
  },

  setFilters: (newFilters) => set({ filters: newFilters }),
}));

// Inicializar fetchProductos
useProductosStore.getState().fetchProductos();

export default useProductosStore;