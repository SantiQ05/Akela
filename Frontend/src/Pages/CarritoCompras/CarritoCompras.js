import React from 'react';
import './CarritoCompras.css';

const ShoppingCart = () => {
  return (
    <section className="shopping-section">
      <div className="shopping-container">
        <div className="shopping-wrapper">
          <div className="shopping-column">
            <div className="shopping-card">
              <div className="shopping-card-body">
                <div className="shopping-row">
                  {/* Productos */}
                  <p className="shopping-placeholder">Aquí se mostrarán los productos del carrito.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoppingCart;
