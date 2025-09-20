import React from 'react';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/Home/Home';
import Productos from './Pages/Productos/Productos';
import CalculaRacion from './Pages/CalculaRacion/CalculaRacion';
import Contacto from './Pages/Contacto/Contacto';
import InicioSesion from './Pages/InicioSesion/InicioSesion';
import Registro from './Pages/Registro/Registro';
import InfoProducto from './Pages/InfoProducto/InfoProducto';
import CarritoCompras from './Pages/CarritoCompras/CarritoCompras';
import InfoUsuario from './Pages/InfoUsuario/InfoUsuario';
import MensajeIniciarSesion from './Pages/MensajeIniciarSesion/MensajeIniciarSesion';
import './index.css';
import Inventario from './Pages/Inventario/Inventario';
import PrivateRoute from './PrivateRoute';
import { useAuth } from './Api/auth';
import roleConstants from './Api/roleConstants';

function App() {
  const { user, loading, logout } = useAuth();

  let isAuthenticated = false;
  if(user && user.user_role == roleConstants.ADMINISTRADOR) {
    isAuthenticated = true;
  }
  console.log(isAuthenticated)

  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/Productos" element={<Productos />} />
          <Route path="/CalculaRacion" element={<CalculaRacion />} />
          <Route path="/Contacto" element={<Contacto />} />
          <Route path="/InicioSesion" element={<InicioSesion />} />
          <Route path="/Registro" element={<Registro />} />
          <Route path="/InfoProducto" element={<InfoProducto />} />
          <Route path="/CarritoCompras" element={<CarritoCompras />} />
          <Route path="/InfoUsuario" element={<InfoUsuario />} />
          <Route path="/MensajeIniciarSesion" element={<MensajeIniciarSesion />} />
          <Route path="/Inventario" element={
             <PrivateRoute isAuthenticated={isAuthenticated}>
                <Inventario />
             </PrivateRoute>
          } />
        </Routes>
        <Footer />
      </Router>
    </div> 
  );
}

export default App;
