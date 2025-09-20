import {React, useEffect, useState } from 'react';
import './Productos.css';
import BarfImg from '../../Assets/Images/Barf.png';
import axios from '../../Api/api';

const PRODUCTS_URL = '/inventory/products/all';

function CardComponent({ item }) {
  return (
      <div className="card-producto">
        <img src={BarfImg} alt="Premium Food" className="card-img" />
        <div className="card-body">
          <h5 className="card-title">{item.name} - {item.size}</h5>
          <div className="label-container">
            <span className="label feature">🐷 Cerdo</span>
            <span className="label feature-two">💪 Vitamina B6</span>
          </div>
          <p className="card-text">
            {item.description}
          </p>
          <div className="card-footer">
            <h3 className="precio">${item.price}</h3>
            <button
              className="btn-comprar"
              onClick={() => window.location.href = `/InfoProducto?idProduct=${item.idProduct}`}
            >
              Comprar
            </button>
          </div>
        </div>
      </div>
  );
}

function Productos() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(PRODUCTS_URL);
  
        if (res.status === 200) {
          setData(res.data.data);
        }
        console.log('Formulario enviado con éxito');
      } catch (error) {
        if (error.response && error.response.status === 500) {
          setData([]);
        }
      }
    };
  
    fetchData();
  }, []);

  return (
    <div className="productos-page">
      <h1 className="titulo-principal">Nuestros productos</h1>
      <h2 className="subtitulo">Caninos</h2>

      <div className="productos-container">

        {data.length === 0 ? (
          <p className="mensaje-P">No hay resultados disponibles.</p>
        ) : (
          data.map((item, index) => (
            <CardComponent key={index} item={item} />
          ))
        )}

      </div>

      <h2 className="subtitulo">Felinos (próximamente)</h2>
      <div className="productos-container">
      <p className="mensaje-P">Pronto más productos disponibles.</p>
      </div>
    </div>
  );
}

export default Productos;
