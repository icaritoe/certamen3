import React, { useState } from 'react';
import './App.css';
import Imagen from './assets/Imagen.jpg';

function Encabezado() {
  return (
    <header className="cine-header">
      <div className="cine-logo">
        <span className="logo-cine">CINE</span>
        <span className="logo-mark">MARK</span>
      </div>
      <p>¡Vive la experiencia en pantalla grande!</p>
    </header>
  );
}

function TarjetaPelicula({ entradas }) {
  const precioPorEntrada = 4500;
  const total = precioPorEntrada * (Number(entradas) || 0);

  return (
    <div className="pelicula-card">
      <img
        src={Imagen}
        alt="Toy Story 5"
        className="pelicula-imagen"
      />
      <h2>Toy Story 5</h2>
      <p><strong>Precio por entrada:</strong> ${precioPorEntrada.toLocaleString('es-CL')}</p>
      <p><strong>N° de entradas:</strong> {entradas || 0}</p>

      <div className="total-box">
        <h3>Total a pagar: ${total.toLocaleString('es-CL')}</h3>
      </div>
    </div>
  );
}

export default function App() {
  const [entradas, setEntradas] = useState(1);

  const handleEntradasChange = (e) => {
    const valor = e.target.value;
    if (valor >= 0) {
      setEntradas(valor);
    }
  };

  return (
    <div className="app-container">
      <Encabezado />

      <div className="input-container">
        <label htmlFor="entradas-input" className="input-label">N° de entradas: </label>
        <input
          id="entradas-input"
          type="number"
          min="0"
          value={entradas}
          onChange={handleEntradasChange}
          className="input-field"
        />
      </div>

      <TarjetaPelicula entradas={entradas} />

      <footer className="cine-footer">
        <p>© 2025 Cinemark. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
