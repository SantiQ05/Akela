import {React, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BackgroundRegistry from '../../Assets/Images/BackgroundRegistry.png'
import './Registro.css';
import axios from '../../Api/api';

const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const REGISTER_URL = '/auth/signup';


function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function Register() {

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    matchPassword: '',
    birthdate: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

    //Oculta los errores despues de 3 segundos
    useEffect(() => {
      if (error) {
        const timer = setTimeout(() => {
          setError(null); 
        }, 3000); 
    
        return () => clearTimeout(timer);
      }
    }, [error]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const passwordValidationRegex = PWD_REGEX.test(formData.password);
    if (!passwordValidationRegex) {
        setError(`La contraseña no cumple con los requisitos minimos`);
        setLoading(false);
        return;
    }

    if (formData.password !== formData.matchPassword) {
      setError('Las contraseñas no coinciden.');
      setLoading(false);
      return;
    }


    try {
      const { name, email, password, birthdate } = formData;
      
      const res = await axios.post(REGISTER_URL, { name, email, password, birthdate });
    
      if (res.status === 200) {
        setResponse('Usuario registrado satisfactoriamente');
        await sleep(2000);
        window.location.href = '/InicioSesion'
      }
      console.log('Formulario enviado con éxito:', res.data);
    
    } catch (error) {
      if (error.response.status === 409) {
        setError('El usuario ya se encuentra registrado');
      }
    
      if (error.response.status === 400) { 
        setError('Los datos proporcionados son incorrectos');
      }
    
      if (error.response.status === 500) {
        setError('Ha ocurrido un error inesperado');
      }
    } finally {
      setFormData({
        name: '',
        email: '',
        password: '',
        matchPassword: '',
        birthdate: '',
      });
      setLoading(false);
    }
  };


  return (
    <div className="register-container">
      <div className="register-box">
        <div className="register-left" style={{backgroundImage: `url(${BackgroundRegistry})`, backgroundSize: 'cover', backgroundPosition: 'center',}}>
          <h2>Bienvenido de vuelta!</h2>
          <p>¿Ya tienes una cuenta?</p>
          <Link to="/InicioSesion">
          <button className="btn-login">Iniciar Sesión</button>
          </Link>
        </div>
        <div className="register-right">
          <h2>Crea tu cuenta</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Nombre" value={formData.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} required />
            <div className="password-container">
              <input name="password" type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
            {!PWD_REGEX.test(formData.password) && formData.password && (
                <div className="password-tooltip">
                  Tu contraseña debe tener al menos 8 caracteres, incluir mayúsculas y un carácter especial.
                </div>
              )}
            </div>
            <input name="matchPassword" type="password" placeholder="Repetir contraseña" value={formData.matchPassword} onChange={handleChange} required />
            <input id="birthdate" name="birthdate" type="date" value={formData.birthdate} onChange={handleChange}required />
            {error && <p className="error-message">{error}</p>} 
            {response && <p className="success-messageSignup">{response}</p>}
            <button type="submit" className="btn-register" disabled={loading}>{loading ? 'Registrandose...' : 'Registrarse'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
