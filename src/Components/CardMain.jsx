import PropTypes from 'prop-types';
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CardFooter,
  CloseButton,
  Divider,
  Heading,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import useLoginStore from "../stores/loginStore";
import useProductosStore from "../stores/productosStore";
import {BadgeCarrito} from './BadgeCarrito.jsx'

export const CardMain = ({
  canPro,
  producto,
  hadleAgregar,
  hadleDisminuir,
}) => {
  const valido = useLoginStore(state => state.valido);
  const deleteProducto = useProductosStore(state => state.deleteProducto);

  const handleDelete = () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este producto?")) {
      deleteProducto(producto.id);
    }
  };

  return (
    <Card
      maxW="sm"
      m="10px"
      boxShadow="10px 10px 5px 0px rgba(0,0,0,0.75)"
      border="2px solid #ededed"
    >
      <CardBody>
        <Box position="relative" h={"380px"}>
          <NavLink
            to={`/detalle/${producto.id}`}
          >
            <Image
              src={producto.image}
              alt="Sin Imagen"
                borderRadius="lg"
                maxH={"375px"}
              />
          </NavLink>
          {valido && (
            <CloseButton
              position="absolute"
              top="10px"
              right="10px"
              size="lg"
              color="red.500"
              bg="white"
              borderRadius="full"
              onClick={handleDelete}
              _hover={{ bg: "red.100" }}
            />
          )}
        </Box>
        <Stack mt="6" spacing="3" h={"200px"}>
          <Heading size="md">
            <NavLink to={`/detalle/${producto.id}`}>{producto.title}</NavLink>
          </Heading>
          <Text overflow={"hidden"} maxH="100px">
            {producto.description}
          </Text>
        </Stack>
        <Box alignItems={"flex-end"}>
          <Text color="blue" fontSize="2xl" textAlign={"right"} mr={"15px"}>
            ${producto.price}
          </Text>
        </Box>
      </CardBody>
      <Divider />
      <CardFooter>
        <ButtonGroup spacing="2">
          <Button variant="solid" colorScheme="blue">
            <NavLink to={`/detalle/${producto.id}`}>Detalle</NavLink>
          </Button>
          <Button
            variant="ghost"
            colorScheme="blue"
            onClick={() => hadleAgregar(producto.id)}
          >
            Agregar
          </Button>
          {canPro > 0 && (
            <Button
              variant="ghost"
              colorScheme="blue"
              onClick={() => hadleDisminuir(producto.id)}
            >
              Quitar
            </Button>
          )}
          <Box display={"flex"} justifyContent={"right"}>
            <NavLink to={"/carrito"}><BadgeCarrito value={canPro} /></NavLink>
          </Box>
        </ButtonGroup>
      </CardFooter>
    </Card>
  );
};

CardMain.propTypes = {
  canPro: PropTypes.number.isRequired,
  producto: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
  }).isRequired,
  hadleAgregar: PropTypes.func.isRequired,
  hadleDisminuir: PropTypes.func.isRequired,
};
