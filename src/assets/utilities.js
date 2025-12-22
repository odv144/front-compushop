import * as Yup from "yup";

export const schemaVal = Yup.object().shape({
  nombre: Yup.string()
    .min(2, "Demasiado corto")
    .max(50, "Demasiado largo")
    .required("Requirido"),
  apellido: Yup.string()
    .min(2, "Demasiado corto")
    .max(50, "Demasiado largo")
    .required("Requirido"),
  telefono: Yup.number()
    .integer()
    .required()
    .positive("Solo números positivos"),
  email: Yup.string().required().email("Correo invalido"),
  mensaje: Yup.string()
    .min(2, "Demasiado corto")
    .max(1000, "Demasiado largo")
    .required("Requirido"),
  titulo: Yup.string()
    .min(2, "Demasiado corto")
    .max(100, "Demasiado largo")
    .required("Requirido"),
  categoria: Yup.string()
    .required("Requirido"),
  cantidad: Yup.number()
    .integer()
    .min(1, "Debe ser al menos 1")
    .required("Requirido"),
  descrición: Yup.string()
    .min(10, "Demasiado corto")
    .max(500, "Demasiado largo")
    .required("Requirido"),
  precio: Yup.number()
    .positive("Debe ser positivo")
    .required("Requirido"),
  imagen: Yup.string()
    .url("Debe ser una URL válida")
    .required("Requirido"),
});