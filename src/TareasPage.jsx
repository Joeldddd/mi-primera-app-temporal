import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function TareasPage() {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    
    setTimeout(() => {
      setTareas([
        { id: 1, titulo: 'Si queres aprender React' },
        { id: 2, titulo: 'Practicas con hooks' },
        { id: 3, titulo: 'Subir proyectos a Githubv' }
      ]);
    }, 1000); 
  }, []);

  return (
    <div>
      <h2>Lista de Tareas</h2>
      {tareas.length === 0 ? (
        <p>Cargando tareas...</p>
      ) : (
        <ul>
          {tareas.map(tarea => (
            <li key={tarea.id}>
              <Link to={`/tarea/${tarea.id}`}>{tarea.titulo}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TareasPage;
