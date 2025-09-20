import {React, useEffect, useState } from "react";
import { useLocation } from 'react-router-dom';
import "./InfoProducto.css";
import Barf from "../../Assets/Images/Barf.png";
import axios from '../../Api/api';

const PRODUCT_URL = '/inventory/product/';
const PRODUCT_FEATURED_URL = '/inventory/products/featured';

function FeaturedComponentInfoProducto({ item }) {
  return (
    <div className="recomendacion-card">
      <img src={Barf} alt="Silver Premier" />
      <div className="card-info">
        <h5>{item.name}</h5>
        <button onClick={() => window.location.href = `/InfoProducto?idProduct=${item.idProduct}`}>Ver más</button>
      </div>
    </div>
  );
}

function ProductComponentInfoProducto({ item }) {
  return (
    <div className="producto-container">
      <div className="producto-info">
        <img src={Barf} alt="Silver Premier" />
      </div>

      <div className="producto-descripcion">
        <h2>{item.name} - {item.size}</h2>
        <p>
          {item.description}
        </p>
        <h3>{item.price} </h3>
        <button>Agregar al carrito</button>
      </div>
    </div>
  );
}
   

const Producto = () => {

  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('idProduct');

  const [data, setData] = useState([]);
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

    useEffect(() => {
      const fetchData = async () => {
        try {
          const res = await axios.get(PRODUCT_URL + id);
    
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
    <div className="producto-container">
      {data.length === 0 ? (
            <p className="mensaje-P">No hay resultados disponibles.</p>
          ) : (
          data.map((item, index) => (
            <ProductComponentInfoProducto key={index} item={item} />
          ))
      )}

      <div className="recomendacion">
        <h2>También te podría interesar</h2>
          {product.length === 0 ? (
            <p className="mensaje-P">No hay resultados disponibles.</p>
          ) : (
            product.map((item, index) => (
              <FeaturedComponentInfoProducto key={index} item={item} />
            ))
          )}
      </div>
    </div>
  );
};

export default Producto;
