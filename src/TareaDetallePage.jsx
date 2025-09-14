import React from 'react';
import { useParams } from 'react-router-dom';

function TareaDetallePage() {
  const { id } = useParams();

  return (
    <div>
      <h1>Detalles de la Tarea</h1>
      <p>ID de la tarea: {id}</p>
    </div>
  );
}

export default TareaDetallePage;