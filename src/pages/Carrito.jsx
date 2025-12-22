import { useEffect } from "react";
import { Box } from "@chakra-ui/react";
import useLoginStore from "../stores/loginStore";
import { Login } from "./Login";
import { ContenidoCarrito } from "../Components/ContenidoCarrito";



export const Carrito = () => {
  const valido = useLoginStore(state => state.valido);

  useEffect(() => {
    if (!valido) {
      sessionStorage.setItem('redirectAfterLogin', '/carrito');
    }
  }, [valido]);

  return (
    <Box>
      {valido ? <ContenidoCarrito /> : <Login />}
    
    
    </Box>
  );
};
