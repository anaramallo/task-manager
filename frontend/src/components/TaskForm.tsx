import { useState, useEffect } from 'react';
import { Task } from '../types/Task';
import * as React from "react";

interface TaskFormProps {
    onSubmit: (task: {
        title: string;
        description: string;
        category: "trabajo" | "universidad" | "PREDA" | "FSD";
        priority: "alta" | "media" | "baja";
        dueDate: string;
        completed: boolean
    }) => void;
    taskToEdit?: Task | null;
    onCancel: () => void;
}

export default function TaskForm({ onSubmit, taskToEdit, onCancel }: TaskFormProps) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'trabajo' as 'trabajo' | 'universidad' | 'PREDA' | 'FSD',
        priority: 'media' as 'alta' | 'media' | 'baja',
        dueDate: '',
        completed: false
    });

    // Si hay una tarea para editar, rellenar el formulario
    useEffect(() => {
        if (taskToEdit) {
            setFormData({
                title: taskToEdit.title,
                description: taskToEdit.description || '',
                category: taskToEdit.category,
                priority: taskToEdit.priority,
                dueDate: taskToEdit.dueDate || '',
                completed: taskToEdit.completed
            });
        }
    }, [taskToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('=== DEBUG ===');
        console.log('taskToEdit:', taskToEdit);
        console.log('formData:', formData);
        console.log('=============');
        onSubmit(formData);

        // Limpiar formulario después de crear (no al editar)
        if (!taskToEdit) {
            setFormData({
                title: '',
                description: '',
                category: 'trabajo',
                priority: 'media',
                dueDate: '',
                completed: false
            });
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {taskToEdit ? 'Editar Tarea' : 'Nueva Tarea'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Título */}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                        Título *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Título de la tarea"
                    />
                </div>

                {/* Descripción */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                        Descripción
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Detalles adicionales..."
                    />
                </div>

                {/* Categoría y Prioridad en la misma fila */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Categoría */}
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Categoría *
                        </label>
                        <select
                            id="category"
                            name="category"
                            required
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                            <option value="trabajo">Trabajo</option>
                            <option value="universidad">Universidad</option>
                            <option value="PREDA">PREDA</option>
                            <option value="FSD">FSD</option>
                        </select>
                    </div>

                    {/* Prioridad */}
                    <div>
                        <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                            Prioridad *
                        </label>
                        <select
                            id="priority"
                            name="priority"
                            required
                            value={formData.priority}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                            <option value="alta">Alta</option>
                            <option value="media">Media</option>
                            <option value="baja">Baja</option>
                        </select>
                    </div>
                </div>

                {/* Fecha límite */}
                <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Fecha límite
                    </label>
                    <input
                        type="date"
                        id="dueDate"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                    >
                        {taskToEdit ? 'Guardar cambios' : 'Crear tarea'}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
}