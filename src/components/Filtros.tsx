import type { Filtro } from '../types/Tarea';
import './Filtros.css';

interface FiltrosProps {
  filtroActual: Filtro;
  onChange: (filtro: Filtro) => void;
}

const OPCIONES: { valor: Filtro; texto: string }[] = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'pendientes', texto: 'Pendientes' },
  { valor: 'completadas', texto: 'Completadas' },
];

function Filtros({ filtroActual, onChange }: FiltrosProps) {
  return (
    <div className="filtros">
      {OPCIONES.map(({ valor, texto }) => (
        <button
          key={valor}
          className={valor === filtroActual ? 'activo' : ''}
          aria-pressed={valor === filtroActual}
          onClick={() => {
            onChange(valor);
          }}
        >
          {texto}
        </button>
      ))}
    </div>
  );
}

export default Filtros;
