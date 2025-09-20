import React, { useState } from "react";
import "./CalculaRacion.css";
import GifDog from "../../Assets/GIF/GifDog2.gif";

const CalculaRacion = () => {
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    tipo: "",
    peso: "",
    edad: "",
    actividad: "",
  });

  // Estado para la ración calculada
  const [racion, setRacion] = useState("");

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Calcular la ración
  const calcularRacion = () => {
    // Validar que todos los campos necesarios estén completos
    if (!formData.tipo || !formData.peso || !formData.edad) {
      alert("Por favor, completa el tipo de mascota, el peso y la edad.");
      return;
    }
    if (formData.edad === "adulto" && !formData.actividad) {
      alert("Por favor, selecciona el nivel de actividad física.");
      return;
    }

    // Validar que el tipo sea perro
    if (formData.tipo !== "perro") {
      alert("Lo sentimos, esta calculadora solo está disponible para perros por ahora.");
      return;
    }

    const peso = parseFloat(formData.peso);
    if (peso <= 0) {
      alert("El peso debe ser mayor a 0.");
      return;
    }

    let factor;
    if (formData.edad === "cachorro") {
      factor = 0.09; // 9% del peso corporal para perros cachorros
    } else if (formData.edad === "adulto") {
      if (formData.actividad === "baja") {
        factor = 0.02; // 2% para perros adultos con baja actividad
      } else if (formData.actividad === "media") {
        factor = 0.025; // 2.5% para perros adultos con media actividad
      } else if (formData.actividad === "alta") {
        factor = 0.035; // 3.5% para perros adultos con alta actividad
      }
    } else if (formData.edad === "senior") {
      factor = 0.02; // 2% del peso corporal para perros senior
    }

    // Calcular ración en gramos y redondear
    const racionCalculada = Math.round(peso * factor * 1000);
    setRacion(racionCalculada);
  };

  return (
    <div className="racion-container">
      <div className="racion-header">
        <h2>¡Calcula aquí la ración para tu mascota!</h2>
        <p>
        Transforma la alimentación de tu perro con nuestra exclusiva dieta BARF, especialmente formulada para 
        satisfacer las necesidades nutricionales de perros de todas las razas, edades y tamaños. Elaborada con 
        ingredientes 100% naturales y cuidadosamente seleccionados, esta dieta está cargada de vitaminas, minerales 
        y oligoelementos esenciales que fortalecen el sistema inmunológico, mejoran la digestión, promueven una piel 
        sana y un pelaje brillante.
        </p>
        <p>¿No estás seguro de cuánto debe comer tu perro al día? ¡No te preocupes! Hemos creado una herramienta práctica que te ayuda a calcular la ración ideal según su peso, edad, nivel de actividad y otros factores importantes. Así garantizas que reciba la cantidad exacta que necesita para mantenerse en su mejor forma.</p>
        <p>Dale a tu perro el cuidado que se merece. Empieza hoy mismo con una alimentación más saludable y natural.</p>
      </div>

      <div className="form-section">
        <div className="form-group">
          <div>
            <label htmlFor="tipo">Tipo de mascota:</label>
            <select id="tipo" value={formData.tipo} onChange={handleChange}>
              <option value="" disabled selected>...</option>
              <option value="perro">Perro</option>
              <option value="gato">Gato</option>
            </select>
          </div>
          <div>
            <label htmlFor="peso">Peso (Kg):</label>
            <input type="number" id="peso" placeholder="Peso en Kg"
            value={formData.peso}
            onChange={handleChange}
            min="0" // Evitar valores negativos
            step="0.1" // Permitir decimales
            />
          </div>
        </div>

        <div className="form-group">
          <div>
            <label htmlFor="edad">Edad:</label>
              <select id="edad" value={formData.edad} onChange={handleChange}>
              <option value="" disabled selected>...</option>
              <option value="cachorro">Cachorro (0-12 meses)</option>
              <option value="adulto">Adulto (1-7 años)</option>
              <option value="senior">Senior (+7 años)</option>
            </select>
          </div>
          <div>
            <label htmlFor="actividad">Actividad física:</label>
              <select id="actividad" value={formData.actividad} onChange={handleChange}>
              <option value="" disabled selected>...</option>
              <option value="baja">Baja Actividad</option>
              <option value="media">Media Actividad</option>
              <option value="alta">Alta Actividad</option>
            </select>
          </div>
        </div>

        <button type="button" className="btn-calcular" onClick={calcularRacion}>
          Calcular
        </button>
      </div>

      <div className="resultado">
        <p>La ración para tu mascota es de: {racion || "80"}g</p>
        <p>Te recomendamos este producto: Premium Food</p>
        <img src={GifDog} alt="Dog GIF" />
      </div>
    </div>
  );
};

export default CalculaRacion;
