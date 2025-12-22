import { Box } from "@chakra-ui/react";
import { CardMain } from "../Components/CardMain";
import useProductosStore from "../stores/productosStore";
import useCarritoStore from "../stores/carritoStore";

export const Home = () => {
  const productos = useProductosStore(state => state.productos);



  const {
    productoExistente,
    buscarProducto,
    disminuirCantidad,
  } = useCarritoStore();

  const hadleAgregar = (compra) => {
    productoExistente(compra);
  };
  const hadleDisminuir = (id) => {
    disminuirCantidad(id);
  };
  const findBuscarProducto = (id) => {
    return (buscarProducto(id) ? buscarProducto(id).unidades : 0);
  };
  return (
    <Box minH="80vh" pt={"20px"}>
    
      <Box display={"flex"} justifyContent={"center"} flexWrap={"wrap"}>
     
        {productos.map((pro) => (
          <CardMain
          
            canPro={findBuscarProducto(pro.id)}
            // canPro={(pro.unidades!=null)?pro.unidades:0}
            key={pro.id}
            producto={pro}
            hadleAgregar={() => hadleAgregar(pro)}
            hadleDisminuir={()=>hadleDisminuir(pro.id)}
           
        
          />
        ))}
      </Box>
    </Box>
  );
};
