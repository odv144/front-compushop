import React, { useContext, useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  Textarea,
  useDisclosure,
} from "@chakra-ui/react";
import imgFormulario from "/img/cargarProductos.jpg?url";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { Login } from "./Login";
import { LoginContext } from "../context/LoginContext";
import { FormGral } from "../Components/FormGral";
import { ProductosContext } from "../context/ProductosContext";

const CargarProducto = () => {
  const {createProducto} = useContext(ProductosContext);
  const { login, valido } = useContext(LoginContext);

  useEffect(() => {
    if (!valido) {
      sessionStorage.setItem("redirectAfterLogin", "/productos/cargar");
    }
  }, [valido]);

  const campos = {
    title: "",
    category: "",
    count: "",
    description: "",
    price: "",
    image: "",
  };

  const enviarDatos = (values, actions) => {
    console.log("Valores antes de enviar", values);
    createProducto(values);
    // Aquí puedes procesar el envío, por ejemplo, enviar a una API
    // actions.resetForm(); // Si quieres resetear el formulario después del envío
  };

  return (
    <Box>
      {valido ? (
        <FormGral
          initial={campos}
          enviarDatos={enviarDatos}
          imgFormulario={imgFormulario}
        />
      ) : (
        <Login />
      )}
      
    </Box>
  );
};

export default CargarProducto;
