import { React, useState, useEffect  } from "react";
import "./Inventario.css";
import axios from '../../Api/api';

const PRODUCTS_URL = '/inventory/products';
const ALL_PRODUCTS_URL = '/inventory/products/all';
const DELETE_PRODUCTS_URL = '/inventory/product/';

function InventoryTableComponent({item}) {

  const deleteProduct = async (idProduct) => {
    try {
      const res = await axios.delete(DELETE_PRODUCTS_URL + idProduct);

      if (res.status === 200) {
        //setResponse("Producto eliminado correctamente");
      }
    } catch (error) {
      if (error.response && error.response.status === 500) {
        //setResponse("Error al eliminar el producto"); 
      }
    }
  };

  const [availableQuantity, setAvailableQuantity] = useState(item.availableQuantity);

  const decrement = () => {
    setAvailableQuantity(qty => Math.max(0, qty - 1)); // Evitar negativos
  };

  const increment = () => {
    setAvailableQuantity(qty => qty + 1);
  };

  const updateProduct = async () => {
    try {
      const res = await axios.put(PRODUCTS_URL, {
        idProduct: item.idProduct,
        name: item.name,
        description: item.description,
        price: item.price,
        size: item.size,
        petCategory: 1, //CORREGIR
        avaliableQuantity: availableQuantity
      });

      if (res.status === 200) {
        //setResponse("Producto eliminado correctamente");
      }
    } catch (error) {
      if (error.response && error.response.status === 500) {
        //setResponse("Error al eliminar el producto"); 
      }
    }
  };



  return (
  
    <tbody>
      <tr>
        <td>{item.name}</td>
        <td>{item.size}</td>
        <td>{item.namePetCategory}</td>
        <td>${item.price}</td>
        <td>
          <button onClick={decrement}>-</button>{availableQuantity}<button onClick={increment}>+</button>
        </td>
        <td>
          <button>✏️</button>
          <button onClick={() => deleteProduct(`${item.idProduct}`)}>🗑️</button>
          <button onClick={() => updateProduct()}>✅</button>
        </td>
      </tr>
    </tbody>
  )
}

const Inventario = () => {

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);

    const [products, setProducts] = useState([]);
  
    useEffect(() => {
      const fetchDataProducts = async () => {
        try {
          const res = await axios.get(ALL_PRODUCTS_URL);
    
          if (res.status === 200) {
            setProducts(res.data.data);
          }
        } catch (error) {
          if (error.response && error.response.status === 500) {
            setProducts([]);
          }
        }
      };
      fetchDataProducts();
    }, []);


    //Oculta los errores despues de 3 segundos
    useEffect(() => {
      if (error) {
        const timer = setTimeout(() => {
          setError(null); 
        }, 3000); 
    
        return () => clearTimeout(timer);
      }
    }, [error]); 

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        size: '',
        petCategory: ''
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
        const res = await axios.post(PRODUCTS_URL, formData);
      
        if (res.status === 200) {
          setResponse('Producto añadido correctamente.');
        }
        console.log('Formulario enviado con éxito:', res.data);
      
      } catch (error) {
        if (error.response.status === 401) {
            setError('No autorizado para realizar esta acción.');
            window.location.href = '/Home'
        }
        if (error.response.status === 403) {
            setError('No autorizado para realizar esta acción.');
            window.location.href = '/Home'
        }
        if (error.response.status === 409) {
            setError('El producto ya existe.');
        }
        if (error.response.status === 500) {
          setError('Ha ocurrido un error inesperado. No recibimos tu mensaje.');
        }
      } finally {
        setFormData({
            name: '',
            description: '',
            price: '',
            size: '',
            petCategory: ''
        });
        setLoading(false);
      }
    };

  return (
    <div className="inventory-container-admin">
      <h1 className="inventory-title-admin">Inventario</h1>
      <section className="inventory-form-admin">
        <form onSubmit={handleSubmit}>
            <div className="form-flex-admin">
            <div className="form-row-admin">
                <div className="form-group-admin">
                <label>Nombre Producto</label>
                <input name="name" type="text" className="text-field-admin" placeholder="Ingrese el nombre" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group-admin">
                <label>Precio</label>
                <input name="price" type="text" className="text-field-admin" placeholder="Ingrese el precio"  value={formData.price} onChange={handleChange} required />
                </div>
                <div className="form-group-admin">
                <label>Tamaño</label>
                <input name="size" type="text" className="text-field-admin" placeholder="Ingrese el tamaño" value={formData.size} onChange={handleChange} required />
                </div>
            </div>

            <div className="form-row-admin">
                <div className="form-group-admin">
                <label>Categoría</label>
                <select name="petCategory" className="text-field-admin" value={formData.petCategory} onChange={handleChange} required >
                    <option>Seleccionar</option>
                    <option value="1">Perro</option>
                    <option value="2">Gato</option>
                </select>
                </div>
                <div className="form-group-admin">
                <label>Imagen</label>
                <input type="text" className="text-field-admin" placeholder="Ingrese una url de imagen" value="" />
                </div>
                <div className="form-group-admin">
                <label>Descripción</label>
                <textarea name="description" className="text-area-admin" value={formData.description} onChange={handleChange} placeholder="Ingrese la descripción" required />
                </div>
            </div>
            </div>

            {error && <p className="error-message">{error}</p>} 
            {response && <p className="success-messageSignup">{response}</p>}

            <div className="add-button-container-admin">
            <button className="add-button-admin" disabled={loading}>{loading ? 'Añadiendo...' : 'Añadir'}</button>
            </div>
        </form>
      </section>

      {/* Tabla */}
      <section className="inventory-table">
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Tamaño</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Cantidad Restante</th>
            <th>Acción</th>
          </tr>
        </thead>
        {products.length === 0 ? (
            <p className="mensaje-P">No hay resultados disponibles.</p>
          ) : (
            products.map((item, index) => (
              <InventoryTableComponent key={index} item={item} />
            ))
          )}
        </table>
      </section>
    </div>
  );
};

export default Inventario;
