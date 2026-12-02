import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import TareaForm from './TareaForm';

describe('TareaForm', () => {
  it('envía el título y la prioridad y vacía el campo', async () => {
    const onAdd = vi.fn();
    render(<TareaForm onAdd={onAdd} />);

    const input = screen.getByLabelText('Título de la tarea');
    await userEvent.type(input, '  Pasear al perro  ');
    await userEvent.selectOptions(screen.getByLabelText('Prioridad'), 'alta');
    await userEvent.click(screen.getByRole('button', { name: 'Añadir' }));

    expect(onAdd).toHaveBeenCalledWith('Pasear al perro', 'alta');
    expect(input).toHaveValue('');
  });

  it('muestra un error y no llama a onAdd si el título es demasiado corto', async () => {
    const onAdd = vi.fn();
    render(<TareaForm onAdd={onAdd} />);

    await userEvent.type(screen.getByLabelText('Título de la tarea'), 'ab');
    await userEvent.click(screen.getByRole('button', { name: 'Añadir' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/al menos 3 caracteres/i);
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('rechaza un título que no empieza por letra o número', async () => {
    const onAdd = vi.fn();
    render(<TareaForm onAdd={onAdd} />);

    await userEvent.type(screen.getByLabelText('Título de la tarea'), '!!! urgente');
    await userEvent.click(screen.getByRole('button', { name: 'Añadir' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/empezar por una letra o un número/i);
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('vacía el campo al pulsar Escape', async () => {
    render(<TareaForm onAdd={() => {}} />);

    const input = screen.getByLabelText('Título de la tarea');
    await userEvent.type(input, 'Algo a medias{Escape}');

    expect(input).toHaveValue('');
  });
});
