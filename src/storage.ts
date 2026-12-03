import type { Tarea } from './types/Tarea';

const CLAVE = 'tareas';

const TAREAS_INICIALES: Tarea[] = [
  { id: 1, titulo: 'Repasar los apuntes de React', prioridad: 'alta', completada: false },
  { id: 2, titulo: 'Hacer la compra', prioridad: 'media', completada: true },
  { id: 3, titulo: 'Salir a correr', prioridad: 'baja', completada: false },
];

export function cargarTareas(): Tarea[] {
  const guardado = localStorage.getItem(CLAVE);
  if (guardado === null) {
    return TAREAS_INICIALES;
  }
  try {
    return JSON.parse(guardado) as Tarea[];
  } catch {
    return TAREAS_INICIALES;
  }
}

export function guardarTareas(tareas: Tarea[]): void {
  localStorage.setItem(CLAVE, JSON.stringify(tareas));
}
