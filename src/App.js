import React, { useState } from 'react';
import Titulo from './Titulo';
import TarjetaDePerfil from './TarjetaDePerfil';
import ListaDeHabilidades from './ListaDeHabilidades';

function App() {
  const usuario = {
    nombre: "Damnyoul",
    profesion: "Músico",
    edad: 20
  };

  const [mostrarLista, setMostrarLista] = useState(true);
  const habilidades = ['React', 'JavaScript', 'HTML'];

  const toggleLista = () => setMostrarLista(!mostrarLista);

  return (
    <div className="App">
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />
      <button onClick={toggleLista}>
        {mostrarLista ? 'Ocultar Habilidades' : 'Mostrar Habilidades'}
      </button>
      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}

export default App;


