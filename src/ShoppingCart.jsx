import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
const CompraConfirmada = lazy(() => import("./pages/CompraConfirmada"));
const RtaMensaje = lazy(() => import("./pages/RtaMensaje"));
// const Carrito = lazy(() => import("./pages/Carrito"));
import { Carrito } from "./pages/Carrito";
// const Home = lazy(() => import("./pages/Home"));
import { Home } from "./pages/Home";
const DetailsPro = lazy(() => import("./pages/DetailsPro"));
const Contacto = lazy(() => import("./pages/Contacto"));
const Login = lazy(() => import("./pages/Login"));
const DatoCliente = lazy(() => import("./pages/DatoCliente"));
const CargarProducto = lazy(() => import("./pages/CargarProducto"));
const Error404 = lazy(() => import("./pages/Error404"));

import { Header } from "./Components/Header";
import { NavBar } from "./Components/NavBar";
import { Footer } from "./Components/Footer";


export const ShoppingCart = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Header />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shoppingCart" element={<Home />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/confirmado" element={<CompraConfirmada />} />
        <Route path="/datocliente" element={<DatoCliente />} />
        <Route path="/envio" element={<RtaMensaje />} />
        <Route path="/detalle/:id" element={<DetailsPro />} />
        <Route path="/productos/cargar" element={<CargarProducto />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <Footer />
    </Suspense>
  );
};
