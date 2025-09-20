import React, { useState } from 'react';
import './Navbar.css';
import Logo from '../../Assets/Images/Logo.png';
import User from '../../Assets/Images/User.png';
import Cart from '../../Assets/Images/Cart.png';
import Inventory from '../../Assets/Images/Inventory.png';
import { Link } from 'react-router-dom';
import { useAuth } from '../../Api/auth';
import roleConstants from '../../Api/roleConstants';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/home">
          <img src={Logo} alt="Logo Akela" className="logo" />
        </Link>
      </div>

      <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/home" onClick={toggleMenu}>Home</Link></li>
          <li><Link to="/productos" onClick={toggleMenu}>Productos</Link></li>
          <li><Link to="/calcularacion" onClick={toggleMenu}>Calcula tu ración</Link></li>
          <li><Link to="/contacto" onClick={toggleMenu}>Contáctanos</Link></li>
          <li>

          {!user ? (
          <Link to="/InicioSesion">
            <button className="btn-loginN">Iniciar Sesión</button>
          </Link>
        ) : (
        
          <div className="navbar-logged-in">
            <Link to="/InfoUsuario">
                <button className="btn-user"> 
                  <img src={User} alt="User" />
                  </button>
            </Link>
            {user.user_role === roleConstants.ADMINISTRADOR ? ( 
              <Link to="/Inventario">
                <button className="btn-user"> 
                  <img src={Inventory} alt="User" />
                </button>
              </Link>
            ) : (
              <div></div>
            )}
            
            <Link to="/CarritoCompras">
              <button className="btn-cart"> 
                <img src={Cart} alt="Cart"/> 
                </button>
            </Link>
          </div>
        )}
          </li>
        </ul>
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
      </div>
    </nav>
  );
};

export default Navbar;
