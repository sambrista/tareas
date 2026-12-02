export type Prioridad = 'baja' | 'media' | 'alta';

export type Filtro = 'todas' | 'pendientes' | 'completadas';

export interface Tarea {
  id: number;
  titulo: string;
  prioridad: Prioridad;
  completada: boolean;
}
