import React from 'react';

function TarjetaDePerfil({ usuario }) {
  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
      <h2>{usuario.nombre}</h2>
      <p>Profesión: {usuario.profesion}</p>
      <p>Edad: {usuario.edad}</p>
    </div>
  );
}

export default TarjetaDePerfil;