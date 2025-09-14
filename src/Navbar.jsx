import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <ul style={{ display: 'flex', gap: '10px', listStyle: 'none' }}>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/tareas">Ver Tareas</Link></li>
        <li><Link to="/crear">Crear Tarea</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;