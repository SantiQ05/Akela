import React from 'react';
import './Footer.css';
import footerDog from '../../Assets/Images/FooterDog.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container" id="container-footer">
        <div className="footer-section">
          <div className="logo-container">
            <img 
              src={footerDog} 
              alt="Logo" 
              style={{ width: '200px', height: '200px' }} 
            />
          </div>
        </div>
        <div className="footer-section">
          <h5 style={{ textAlign: 'center', color: '#fff' }}>Enlaces</h5>
          <ul>
            <li><a href="#">When your pet is missing</a></li>
            <li><a href="#">Recently found</a></li>
            <li><a href="#">How to adopt?</a></li>
            <li><a href="#">Pets for adoption</a></li>
            <li><a href="#">Material gifts</a></li>
            <li><a href="#">Help with walks</a></li>
            <li><a href="#">Volunteer activities</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h5 style={{ textAlign: 'center', color: '#fff' }}>Contacto</h5>
          <p><strong>Ciudad:</strong> Bogotá D.C., Colombia</p>
          <p><strong>Teléfono:</strong> 3197922537</p>
          <p><strong>Correo:</strong> premierfoodspets@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 Copyright: <a href="/">Akela</a>
      </div>
    </footer>
  );
};

export default Footer;
