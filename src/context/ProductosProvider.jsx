import { useEffect, useState } from "react";
import { ProductosContext } from "./ProductosContext";

export function ProductosProvider({ children }) {
  // const api = ' https://api.escuelajs.co/api/v1/products'  //requiere cambiar la imagen a images[0]
 //const api = "https://fakestoreapi.com/products";
  const api = "https://back-compushop.vercel.app/api/products";
  //const api = "http://localhost:3000/api/products";
  const [productos, setProductos] = useState([]);

  const fetchProductos = async () => {
    const response = await fetch(api);
    const data = await response.json();
     console.log(data[0]);
    setProductos(data);
  };
  
  const createProducto = async (pro) => {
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
    setProductos([...productos, newProducto]);
  };

  const [filters, setFilters] = useState({
    category: "electronics",
    price: 0,
  });

  useEffect(() => {
    fetchProductos();
    
  }, []);
  
  // const filterProductos = (productos) => {
  //   return productos.filter((productos) => {
  //     return productos.category == filters.category;
  //   });
  // };
  
  // const ProductFilter=()=>{
  //   return (productos.filter(pro=>{return (pro!=undefined && pro.category==filters.category)})   )
  // }

  return (
    <ProductosContext.Provider value={{productos, createProducto}}>
      {children}
    </ProductosContext.Provider>
  );
}
