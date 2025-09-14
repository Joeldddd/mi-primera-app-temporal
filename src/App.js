import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import HomePage from './HomePage';
import TareasPage from './TareasPage';
import CrearTareaPage from './CrearTareaPage';
import TareaDetallePage from './TareaDetallePage';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tareas" element={<TareasPage />} />
        <Route path="/crear" element={<CrearTareaPage />} />
        <Route path="/tarea/:id" element={<TareaDetallePage />} />
      </Routes>
    </div>
  );
}

export default App;

