import {React, useState, useEffect } from 'react';
import './InfoUsuario.css';
import InfoDog from '../../Assets/Images/InfoDog.png';
import { useAuth } from '../../Api/auth';
import roleConstants from '../../Api/roleConstants';

const PerfilUsuario = () => {
  const { user, loading, logout } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthday: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="perfil-usuario-container">
      <div className="first-row">
      <div className="info-usuario">
        <h2>Información General</h2>
        <p className="subtitulo">
          Asegúrate de que la información registrada sea correcta y esté al día para garantizar una mejor experiencia en el sistema.
        </p>

        <div className="columnaI">
        <div className="campo">
          <label>Nombre</label>
          <input type="text" placeholder="Nombre" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label>Correo Electrónico</label>
          <input type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        </div>
        </div>
        <div className="columnaI">
        <div className="campo">
          <label>Fecha de Nacimiento</label>
          <input type="date" placeholder="Fecha de Nacimiento" value={formData.birthdate} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label>Teléfono</label>
          <input type="text" placeholder="Teléfono" value={formData.phone} onChange={handleChange} required />
        </div>
        </div>

        <button className="guardar-cambios">Guardar Cambios</button>
        <button className="cerrar-sesion" onClick={logout}>Cerrar Sesión</button>
      </div>

      <div className="imagen-perfil">
        <img src={InfoDog} alt="Dog profile" />
      </div>
      </div>

      {user && user.user_role !== roleConstants.ADMINISTRADOR ? ( 
              <div className="historial-compras">
                <h2>Historial de Compras</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Fecha de compra</th>
                      <th>Producto</th>
                      <th>Tamaño</th>
                      <th>Cantidad</th>
                      <th>Precio Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>10/05/2025</td>
                      <td>Premium Food</td>
                      <td>100gr</td>
                      <td>2</td>
                      <td>$100.000</td>
                    </tr>
                    {/* Puedes agregar más compras aquí */}
                  </tbody>
                </table>
              </div>
            ) : (
              <div></div>
            )}
    </div>
  );
};

export default PerfilUsuario;
