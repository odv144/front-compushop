import { useEffect } from "react";
import { Box } from "@chakra-ui/react";
import imgFormulario from "/img/cargarProductos.jpg?url";
import { Login } from "./Login";
import { FormGral } from "../Components/FormGral";
import useLoginStore from "../stores/loginStore";
import useProductosStore from "../stores/productosStore";

const CargarProducto = () => {
  const createProducto = useProductosStore(state => state.createProducto);
  const valido = useLoginStore(state => state.valido);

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

  const enviarDatos = (values) => {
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
