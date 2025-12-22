import PropTypes from 'prop-types';
import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
//pensado para reutilizar en msj de confirmacion
export const PopMensaje = ({
  initial,
  values,
  isOpen,
  onClose,
  titulo="Enviar Datos",
  txtBtn="Confirmar Envío",
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent borderRadius="15px">
        <ModalHeader
          fontSize="1.5rem"
          textAlign="center"
          bg="blue.300"
          borderRadius="15px 0px "
          textShadow="2px 2px 2px white"
        >
          {titulo}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {Object.keys(initial).map((key) => (
            <Text key={key}>
              <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
              {values[key]}
            </Text>
          ))}
        </ModalBody>

        <ModalFooter>
          <Button variant="outline" mr={3} onClick={onClose}>
            <NavLink to={"/envio"}>{txtBtn}</NavLink>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

PopMensaje.propTypes = {
  initial: PropTypes.object.isRequired,
  values: PropTypes.object.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  titulo: PropTypes.string,
  txtBtn: PropTypes.string,
};
