import { useContext, useEffect } from "react";
import { Box } from "@chakra-ui/react";
import { LoginContext } from "../context/LoginContext";
import { Login } from "./Login";
import { ContenidoCarrito } from "../Components/ContenidoCarrito";



export const Carrito = () => {
  const { login,valido } = useContext(LoginContext);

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
