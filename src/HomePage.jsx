import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      <h1>Bienvenido a tu App de Tareas mi Brodel</h1>
      <p>Puedes ver tus tareas o crear una nueva.</p>
      <Link to="/tareas">Ir a la Lista de Tareas</Link>
    </div>
  );
}

export default HomePage;