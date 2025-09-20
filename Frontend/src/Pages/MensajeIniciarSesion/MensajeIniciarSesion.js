import React from 'react';
import { Link } from 'react-router-dom';
import './MensajeIniciarSesion.css';

function MensajeIniciarSesion() {
  return (
    <div className="no-session-container">
      <div className="no-session-card">
        <h2>
        <h2> Parece que no has iniciado sesión{' '}
            <img src="/assets/images/huellita.png" alt="Huellita" style={{ width: '24px', height: '24px', marginLeft: '8px' }} />
        </h2>

        </h2>
        <p> Para continuar con tu compra, por favor inicia sesión en tu cuenta. 
            Si aún no tienes una cuenta, puedes registrarte aquí para disfrutar 
            de un proceso de compra más rápido y seguro.</p>
        <div className="no-session-buttons">
            <Link to= "/InicioSesion">
            <button className="btn-loginM">Registrarse</button>
            </Link>

            <Link to= "/Registro">
            <button className="btn-registerM">Registrarse</button>
            </Link>
        </div>
      </div>
    </div>
  );
}

export default MensajeIniciarSesion;
