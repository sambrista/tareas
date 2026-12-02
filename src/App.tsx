import Header from './components/Header';
import Card from './components/Card';
import type { Filtro, Prioridad, Tarea } from './types/Tarea';
import TareaList from './components/TareaList';
import { useState } from 'react';
import Resumen from './components/Resumen';
import Pendientes from './components/Pendientes';
import { contarPorPrioridad } from './utils/estadisticas';
import Filtros from './components/Filtros';
import TareaForm from './components/TareaForm';

const TAREAS_INICIALES: Tarea[] = [
  { id: 1, titulo: 'Repasar los apuntes de React', prioridad: 'alta', completada: false },
  { id: 2, titulo: 'Hacer la compra', prioridad: 'media', completada: true },
  { id: 3, titulo: 'Salir a correr', prioridad: 'baja', completada: false },
];

function App() {
  const [tareas, setTareas] = useState<Tarea[]>(TAREAS_INICIALES);
  const [filtro, setFiltro] = useState<Filtro>('todas');
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientesPorPrioridad = contarPorPrioridad(tareas);

  const tareasVisibles = tareas.filter((tarea) => {
    if (filtro === 'pendientes') return !tarea.completada;
    if (filtro === 'completadas') return tarea.completada;
    return true;
  });

  function alternarTarea(id: number) {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
      ),
    );
  }

  function borrarTarea(id: number) {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  }

  function agregarTarea(titulo: string, prioridad: Prioridad) {
    const tareaNueva: Tarea = {
      id: Date.now(),
      titulo: titulo,
      prioridad: prioridad,
      completada: false,
    };
    setTareas([...tareas, tareaNueva]);
  }

  function borrarCompletadas() {
    if (!window.confirm(`¿Seguro que quieres borrar ${completadas} tareas completadas?`)) {
      return;
    }
    setTareas(tareas.filter((t) => !t.completada));
  }

  return (
    <div className="app">
      <Header titulo="Mis tareas" subtitulo="Organiza tu día con React" />

      <Card titulo={'Nueva tarea'}>
        <p>Aquí irá el formulario</p>
      </Card>

      <Card titulo="Listado">
        <Filtros filtroActual={filtro} onChange={setFiltro} />
        <TareaList tareas={tareasVisibles} onDelete={borrarTarea} onToggle={alternarTarea} />
        <Resumen total={tareas.length} completadas={completadas} />
        <Pendientes porPrioridad={pendientesPorPrioridad} />
        {completadas > 0 && <button onClick={borrarCompletadas}>Borrar completadas</button>}
      </Card>
      <Card titulo="Añadir tarea">
        <TareaForm onAdd={agregarTarea} />
      </Card>
    </div>
  );
}

export default App;
