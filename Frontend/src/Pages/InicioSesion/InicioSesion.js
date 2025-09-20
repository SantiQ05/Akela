import { React, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './InicioSesion.css';
import Logo from '../../Assets/Images/Logo.png'
import BackgroundLogIn from '../../Assets/Images/BackgroundLogIn.png'

import axios from '../../Api/api';

const LOGIN_URL = '/auth/signin';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function Login() {

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  //Oculta los errores despues de 3 segundos
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null); 
      }, 3000); 
  
      return () => clearTimeout(timer);
    }
  }, [error]); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(LOGIN_URL, formData);
    
      if (res.status === 200) {
        setResponse('Usuario autenticado satisfactoriamente');
        await sleep(2000);
        window.location.href = '/Home'
      }
      console.log('Formulario enviado con éxito:', res.data);
    
    } catch (error) {
      if (error.response.status === 404) {
        setError('El usuario no se encuentra registrado');
      }
    
      if (error.response.status === 403) { 
        setError('Las credenciales proporcionadas son incorrectas');
      }
    
      if (error.response.status === 500) {
        setError('Ha ocurrido un error inesperado');
      }
    } finally {
      setFormData({
        email: '',
        password: '',
      });
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <div className="logo-placeholder">
            <img src= {Logo} alt="Logo" />
          </div>
          <h2>Inicia Sesión</h2>
          <form onSubmit={handleSubmit}>
            <input name="email" type="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
            {error && <p className="error-message">{error}</p>}
            {response && <p className="success-messageLogin">{response}</p>}
            <button type="submit" className="btn-loginL"  disabled={loading}>{loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}</button>
          </form>
        </div>
        <div className="login-right" style={{backgroundImage: `url(${BackgroundLogIn})`, backgroundSize: 'cover', backgroundPosition: 'center',}}>
          <h3>¿Aún no tienes una cuenta?</h3>
          <p>Regístrate aquí para empezar a disfrutar de todos nuestros servicios.</p>
          <Link to= "/Registro">
          <button className="btn-registerL">Registrarse</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
