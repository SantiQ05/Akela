import {React, useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import GroupOfDogs from '../../Assets/Images/GroupOfDogs.png';
import Nutricion from '../../Assets/Images/Nutricion.png';
import Salud from '../../Assets/Images/Salud.png';
import Peso from '../../Assets/Images/Peso.png';
import BannerDogs from '../../Assets/Images/BannerDogs.png';
import Barf from '../../Assets/Images/Barf.png';

import axios from '../../Api/api';

const PRODUCT_FEATURED_URL = '/inventory/products/featured';



function FeaturedComponentHome({ item }) {
  return (
    <div className="card">
      <img src={Barf} alt="Silver Premier" />
      <h5>{item.name}</h5>
      <button onClick={() => window.location.href = `/InfoProducto?idProduct=${item.idProduct}`}>¡Compra ya!</button>
  </div>
  );
}

const Home = () => {
  const [product, setFeaturedProducts] = useState([]);
    
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const res = await axios.get(PRODUCT_FEATURED_URL);
  
        if (res.status === 200) {
          setFeaturedProducts(res.data.data);
        }
        console.log('Formulario enviado con éxito');
      } catch (error) {
        if (error.response && error.response.status === 500) {
          setFeaturedProducts([]);
        }
      }
    };
  
    fetchFeaturedProducts();
  }, []);

  return (
    <>
      <div className="intro-text">
        <h1>Nutrición natural</h1>
        <h1>para tu mejor amigo</h1>
        <p>
          Transforma la alimentación de tu perro con nuestra exclusiva dieta BARF, pensada para todas las razas y tamaños. 
          100% natural y cargada de vitaminas y oligoelementos esenciales, es el alimento que tu fiel amigo necesita para estar 
          más saludable, lleno de energía y feliz.
        </p>
        <p>
          ¿Te preguntas cuánto debe comer? ¡Te ayudamos a encontrar la dosis perfecta!
        </p>
        <Link to="/CalculaRacion">
        <button className="btn-orange">
          Calcula aquí tu ración
          </button>
          </Link>
          
          <Link to="/Productos">
          <button className="btn-black">
            Explora nuestros productos
            </button>
            </Link>
      </div>

      <div className="intro-img">
        <img src={GroupOfDogs} alt="Grupo de perros" />
      </div>

      <h2 className="benefit-title">Beneficios </h2>
      <div className="benefit-card">
        <img src={Nutricion} alt="Nutrición" />
        <h3>Mejora de la digestión</h3>
        <h3>y bienestar intestinal</h3>
        <p>
          Mejora la digestión al equilibrar la flora intestinal y facilitar la absorción de nutrientes, 
          reduciendo problemas digestivos y fortaleciendo el sistema gastrointestinal.
        </p>
      </div>

      <div className="benefit-card">
        <img src={Salud} alt="Salud" />
        <h3>Fortalecimiento del </h3>
        <h3>sistema inmunológico</h3>
        <p>
          Enriquecida con vitaminas, minerales y antioxidantes, nuestra comida BARF cocinada refuerza las defensas naturales de tu 
          perro, manteniéndolo saludable y lleno de energía.
        </p>
      </div>

      <div className="benefit-card">
        <img src={Peso} alt="Peso" />
        <h3>Control del peso y </h3>
        <h3>composición corporal</h3>
        <p>
          Nuestra comida BARF cocinada regula el metabolismo de tu perro, ayudando a mantener un peso ideal de manera natural y saludable, 
          sin afectar su vitalidad.
        </p>
      </div>

      <img className="banner-img" src={BannerDogs} alt="Banner perros" />

      <h2 className="section-title">¿Por qué elegir Akela?</h2>
      <p className="section-description">
      En Akela, entendemos que tu mascota es parte de tu familia, y por eso nos esforzamos en ofrecer solo lo mejor. Nuestra comida BARF marca la diferencia 
      porque está elaborada con ingredientes naturales de alta calidad, cuidadosamente seleccionados y horneados para conservar todos sus nutrientes. Cada ración 
      está diseñada para brindar una nutrición completa y balanceada, enriquecida con vitaminas y oligoelementos esenciales que fortalecen el sistema inmunológico, 
      mejoran la digestión y promueven una piel y pelaje saludables.
      </p>
      <p className="section-description">
      Ofrecemos un alimento fresco, sabroso y nutritivo que respeta la naturaleza carnívora de tu perro. Ya sea cachorro, adulto o senior, tu compañero merece una dieta que le brinde energía, vitalidad y una vida más larga y feliz. Elige Akela y forma parte de una comunidad que prioriza la salud, el amor y el cuidado verdadero por nuestros animales.
      </p>

      <div className="cards-container">
        {product.length === 0 ? (
            <p className="mensaje-P">No hay resultados disponibles.</p>
          ) : (
            product.map((item, index) => (
              <FeaturedComponentHome key={index} item={item} />
            ))
          )}
      </div>
    </>
  );
};

export default Home;
