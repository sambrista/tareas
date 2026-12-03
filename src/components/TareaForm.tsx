import { useState, type KeyboardEvent } from 'react';
import type { Prioridad } from '../types/Tarea';
import './TareaForm.css';

interface TareaFormProps {
  onAdd: (titulo: string, prioridad: Prioridad) => void;
}

const REGEX_TITULO = /^[\p{L}\p{N}]/u;

function TareaForm({ onAdd }: TareaFormProps) {
  const [titulo, setTitulo] = useState('');
  const [error, setError] = useState('');
  const [prioridad, setPrioridad] = useState<Prioridad>('media');

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const tituloLimpio = titulo.trim();

    if (tituloLimpio.length < 3) {
      setError('La tarea debe tener al menos 3 caracteres');
      return;
    }

    if (!REGEX_TITULO.test(tituloLimpio)) {
      setError('El título debe empezar por una letra o un número');
      return;
    }

    onAdd(tituloLimpio, prioridad);
    setTitulo('');
    setPrioridad('media');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setTitulo('');
      setError('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="tarea-form">
      <input
        type="text"
        value={titulo}
        placeholder="Nueva tarea..."
        aria-label="Título de la tarea"
        onChange={(e) => setTitulo(e.target.value)}
        onKeyDown={handleKeyDown}
      ></input>
      <select
        value={prioridad}
        aria-label="Prioridad"
        onChange={(e) => {
          setPrioridad(e.target.value as Prioridad);
        }}
      >
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>
      <button type="submit">Añadir</button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TareaForm;
