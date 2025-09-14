import React from 'react';
import { useForm } from 'react-hook-form';

function CrearTareaPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert("Tarea creada: " + data.titulo);
  };
  return (
    <div>
      <h1>Crear Nueva Tarea</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Título de la tarea"
          {...register("titulo", { required: true })}
        />
        {errors.titulo && <span>Este campo es obligatorio.</span>}
        <button type="submit">Crear Tarea</button>
      </form>
    </div>
  );
}

export default CrearTareaPage;
