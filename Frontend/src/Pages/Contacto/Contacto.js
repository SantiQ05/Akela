import {React, useState } from "react";
import "./Contacto.css";
import ContactDog from "../../Assets/Images/ContactDog.png";

import axios from '../../Api/api';

const CONTACT_FORM_URL = '/contactForm/send-message';

const Contacto = () => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
  
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      petCategory: '',
      message: ''
    });
  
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
        const res = await axios.post(CONTACT_FORM_URL, formData);
      
        if (res.status === 200) {
          setResponse('Hemos recibido tu mensaje. Te contactaremos pronto.');
        }
        console.log('Formulario enviado con éxito:', res.data);
      
      } catch (error) {
        if (error.response.status === 500) {
          setError('Ha ocurrido un error inesperado. No recibimos tu mensaje.');
        }
      } finally {
        setFormData({
          name: '',
          email: '',
          phone: '',
          petCategory: '',
          message: ''
        });
        setLoading(false);
      }
    };
  
  return (
    <div className="contacto-container">
      <div className="form-card">
        <h1>¿Necesitas ayuda?</h1>
        <p>
          Estamos aquí para ayudarte a ofrecer la mejor nutrición a tu mascota.
          Si tienes preguntas sobre nuestros productos o cómo adaptar la alimentación
          de tu compañero, no dudes en dejarnos tus datos. ¡Con gusto te ayudaremos!
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-groupC">
              <label htmlFor="name">Nombre</label>
              <input name="name" type="text" id="name" value={formData.name} onChange={handleChange} />
            </div>
            <div className="form-groupC">
              <label htmlFor="phone">Teléfono</label>
              <input name="phone" type="tel" id="phone" value={formData.phone} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-groupC">
              <label htmlFor="email">E-mail</label>
              <input name="email" type="email" id="email"  value={formData.email} onChange={handleChange}/>
            </div>
            <div className="form-groupC">
              <label htmlFor="petType">Tipo de mascota</label>
              <select name="petCategory" id="petType" value={formData.pet_type} onChange={handleChange}>
                <option value="Seleccionar">...</option>
                <option value="1">Perro</option>
                <option value="2">Gato</option>
              </select>
            </div>
          </div>

          <div className="form-groupC mensaje">
            <label htmlFor="message">Mensaje</label>
            <textarea name="message" id="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
          </div>

          {error && <p className="error-message">{error}</p>}
          {response && <p className="success-messageContacto">{response}</p>}

          <button type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Enviar'}</button>
        </form>
      </div>

      <div className="contacto-img">
        <img src={ContactDog} alt="Perro contactando" />
      </div>
    </div>
  );
};

export default Contacto;
