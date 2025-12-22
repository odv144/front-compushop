import { Box } from "@chakra-ui/react";

import { BadgeCarrito } from "./BadgeCarrito";

import { NavBarLink } from "./NavBarLink";
import { NavLink } from "react-router-dom";
import useCarritoStore from "../stores/carritoStore";
export const NavBar = () => {
 const canPro = useCarritoStore(state => state.canPro);
 
  
  return (
    <Box display="flex" flexDirection={["row"]} justifyContent={'space-evenly'} >
      <Box
        display="flex"
        flexDirection={['column',"row"]}
        fontWeight={"900"}
        color="#960606"
        fontFamily={"sans-serif"}
        textShadow={"1px 1px #ffae00"}
        p="10px"
        
      >
        
        <NavBarLink href={"/"} data={"Home"} />
        <NavBarLink href={"/carrito"} data={"Carrito"} />
        <NavBarLink href={"/productos/cargar"} data={"Cargar Producto"} />
        <NavBarLink href={"/contacto"} data={"Contact"} />
      </Box>
      <Box display={"flex"} justifyContent={"right"}>
        <NavLink to={"/carrito"}>
          <BadgeCarrito value={canPro} />
        </NavLink>
      </Box>
    </Box>
  );
};
