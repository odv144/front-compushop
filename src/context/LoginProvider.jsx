import React, { useState } from "react";
import { LoginContext } from "./LoginContext";

//const api = "http://localhost:3000/auth/login";
const api = "https://back-compushop.vercel.app/auth/login";
const initValues = {
  user: "Omar Dario",
  email: "omar.virili@gmail.com",
  pass: "1234",
  validado: false,
};
const credenciales = async (user,pass) => {
  try{

    const response = await fetch(api,{'method':'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({email:user, password:pass})});
      const data = await response.json();
      
      return data.token
    }catch(error){
      console.log("Error en login:", error);
      return null;
    }
};
export const LoginProvider = ({ children }) => {
  const [login, setLogin] = useState(initValues);
  const [valido, setValido] = useState(false);
  const [authToken, setAuthToken] = useState(''); 
  const validarLogin = async (email, pass) => {
    const token = await credenciales(email, pass);
    if (token) {
      // Almacena el token en localStorage y actualiza el estado
      localStorage.setItem('token', token);
      setAuthToken(token);
      setValido(true);
      return true;
    } else {
      setValido(false);
      return false;
    }
  };
  const cerrarSeccion = () => {
    setValido(false);
  };
  return (
    <LoginContext.Provider
      value={{ login,authToken, validarLogin, valido, cerrarSeccion }}
    >
      {children}
    </LoginContext.Provider>
  );
};
