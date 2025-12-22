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
import { Formik, Form, Field } from "formik";
import { useEffect } from "react";

import { schemaVal } from "../assets/utilities.js";
import { NavLink } from "react-router-dom";
import { FormCampos } from "./FormCampos";
import { PopMensaje } from "./PopMensaje";

export const FormGral = ({ initial, enviarDatos, imgFormulario }) => {
 // const { isOpen, onOpen, onClose } = useDisclosure();

  const labels = {
    title: "Título",
    category: "Categoría",
    count: "Cantidad",
    description: "Descripción",
    price: "Precio",
    image: "Imagen",
  };

  return (
    <Formik
      initialValues={initial}
      //validationSchema={schemaVal}
      onSubmit={enviarDatos}
    >
      {({ errors, touched, values }) => {
        return (
          <Flex
            justify="space-around"
            flexDirection={{ base: "column", sm: "column", md: "row" }}
          >
            {/* <PopMensaje
              initial={initial}
              values={values}
              isOpen={isOpen}
              onClose={onClose}
              titulo="Guardar Producto"
              txtBtn="Confirmar Guardado"
            /> */}

            <Box w={["90vw", "90vw", "40vw"]} m="5px 10px" textAlign="center">
              <Form>
                {Object.keys(initial).map((key) => {
                  if (key === "mensaje") {
                    return (
                      <Field key={key} name={key}>
                        {({ field, form }) => (
                          <FormControl
                            isInvalid={
                              form.errors.mensaje && form.touched.mensaje
                            }
                          >
                            <FormLabel htmlFor="mensaje">Mensaje</FormLabel>
                            <Textarea
                              {...field}
                              id="mensaje"
                              placeholder="Mensaje"
                              focusBorderColor="rgba(0,0,0,0.04)"
                            ></Textarea>
                          </FormControl>
                        )}
                      </Field>
                    );
                  } else {
                    return (
                      <FormCampos
                      key={key}
                        label={labels[key] || key}
                        fieldName={key}
                        placeholder={`Ingrese ${labels[key] || key}`}
                      />
                    );
                  }
                })}
                <Button type="submit" p="2px 30px" m="10px 10px">
                  Enviar
                </Button>
                {/* boton que abre el modal para confirmar envio
                 <Button type="submit" onClick={onOpen} p="2px 30px" m="10px 10px">
                  Enviar
                </Button> 
                */}
                <Button type="reset" p="2px 30px" m="10px 10px">
                  Limpiar{" "}
                </Button>
              </Form>
            </Box>
            <Box
              w={["100vw", "70vw", "40vw"]}
              pt="10px"
              opacity="0.4"
              display="flex"
            >
              <Image
                src={imgFormulario == undefined ? "nada" : imgFormulario}
                borderRadius="25%"
                m={{ base: "5 15px", sm: "5px 25px" }}
                justifyItems="center"
              />
            </Box>
          </Flex>
        );
      }}
    </Formik>
  );
};
