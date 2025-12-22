import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { NavLink, useNavigate } from "react-router-dom";
import useLoginStore from "../stores/loginStore";

import { Image } from "@chakra-ui/react";
import portada from "/img/portada.jpg";

export const Header = () => {
  const navigate = useNavigate();
  const login = useLoginStore(state => state.login);
  const valido = useLoginStore(state => state.valido);
  const cerrarSeccion = useLoginStore(state => state.cerrarSeccion);

const logout=()=>{
  cerrarSeccion();
  navigate('/')
 
}

  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      flexDir={"column"}
      bgColor="#e3e3e3"
      // maxH="100vw"
      // minH="20vh"
      // bg="radial-gradient(ellipse at center, rgba(10,38,52,1) 15%, rgba(32,60,114,1) 28%, rgba(89,197,47,1) 77%, rgba(115,115,115,1) 100%)"
    >
      <Image
        src={portada}
        alt="Imagen de portada compushop"
        maxW={"50vw"}
        borderRadius={"15px"}
      />

      <Text
        fontSize={"2em"}
        textShadow={"2px 2px red"}
        fontFamily="cursive"
        color={"white"}
        fontWeight={"bold"}
        textAlign={"center"}
      >
        Siempre trabajando para darte la mejor calidad
      </Text>
      <Flex mb='15px'>
      
          {valido ?
          <Text color="gray" fontSize={"1.5em"} >
           {login.user} 
            <Button
            colorScheme="teal" 
            variant={'solid'}
            textShadow={'2px 2px black'}
            onClick={logout}
            m='5px'
            >
            LOGOUT&apos;
          
            </Button>
          </Text>
          : 
          <Button colorScheme="red" variant={"outline"}>
            <NavLink
              to={"/login"}
            >
              <Text color="red" fontSize={"1.5em"}>
                Login
              </Text>
            </NavLink>
          </Button> 
        }
      </Flex>
      
    </Box>
  );
};
