import { Task } from '../types/Task';

const API_URL = 'http://localhost:8080/tasks';

// Obtener todas las tareas
export const getAllTasks = async (): Promise<Task[]> => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al obtener tareas');
    return response.json();
};

// Obtener tareas por categoría
export const getTasksByCategory = async (category: string): Promise<Task[]> => {
    const response = await fetch(`${API_URL}?category=${category}`);
    if (!response.ok) throw new Error('Error al obtener tareas');
    return response.json();
};

// Crear nueva tarea
export const createTask = async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
    });
    if (!response.ok) throw new Error('Error al crear tarea');
    return response.json();
};

// Actualizar tarea
export const updateTask = async (id: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
    });
    if (!response.ok) throw new Error('Error al actualizar tarea');
    return response.json();
};

// Eliminar tarea
export const deleteTask = async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar tarea');
};

// Toggle completado
export const toggleCompleted = async (id: string): Promise<Task> => {
    const response = await fetch(`${API_URL}/${id}/toggle`, {
        method: 'PATCH',
    });
    if (!response.ok) throw new Error('Error al cambiar estado');
    return response.json();
};