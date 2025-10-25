import { useState, useEffect } from 'react';
import { Task } from './types/Task';
import * as taskService from './services/taskService';
import TaskCard from './components/TaskCard';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';

function App() {
    // Estados
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [loading, setLoading] = useState(true);

    // Cargar tareas al montar el componente
    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            setLoading(true);
            const data = await taskService.getAllTasks();
            setTasks(data);
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            alert('Error al cargar las tareas');
        } finally {
            setLoading(false);
        }
    };

    // Filtrar tareas
    const filteredTasks = selectedFilters.length === 0
        ? tasks
        : tasks.filter(task => selectedFilters.includes(task.category));
    console.log('📊 DEBUG FILTROS:');
    console.log('selectedFilters:', selectedFilters);
    console.log('tasks:', tasks);
    console.log('filteredTasks:', filteredTasks);
    console.log('---');

    // Contar tareas por categoría
    const taskCounts = {
        trabajo: tasks.filter(t => t.category === 'trabajo').length,
        universidad: tasks.filter(t => t.category === 'universidad').length,
        PREDA: tasks.filter(t => t.category === 'PREDA').length,
        FSD: tasks.filter(t => t.category === 'FSD').length,
    };

    // Toggle filtro
    const handleFilterToggle = (filter: string) => {
        if (selectedFilters.includes(filter)) {
            setSelectedFilters(selectedFilters.filter(f => f !== filter));
        } else {
            setSelectedFilters([...selectedFilters, filter]);
        }
    };

    // Crear o actualizar tarea
    const handleSubmitTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
        try {
            if (editingTask) {
                // Editar
                await taskService.updateTask(editingTask.id!, taskData);
            } else {
                // Crear
                await taskService.createTask(taskData);
            }
            await loadTasks();
            setShowForm(false);
            setEditingTask(null);
        } catch (error) {
            console.error('Error al guardar tarea:', error);
            alert('Error al guardar la tarea');
        }
    };

    // Eliminar tarea
    const handleDeleteTask = async (id: string) => {
        if (!confirm('¿Estás seguro de eliminar esta tarea?')) return;

        try {
            await taskService.deleteTask(id);
            await loadTasks();
        } catch (error) {
            console.error('Error al eliminar tarea:', error);
            alert('Error al eliminar la tarea');
        }
    };

    // Toggle completado
    const handleToggleComplete = async (id: string) => {
        try {
            await taskService.toggleCompleted(id);
            await loadTasks();
        } catch (error) {
            console.error('Error al cambiar estado:', error);
            alert('Error al cambiar el estado');
        }
    };

    // Abrir formulario para editar
    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    // Cancelar formulario
    const handleCancelForm = () => {
        setShowForm(false);
        setEditingTask(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-2xl font-bold text-indigo-600">Cargando...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">Gestor de Tareas</h1>
                            <p className="text-gray-600">Organiza tu trabajo y universidad</p>
                        </div>
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md"
                            >
                                + Nueva Tarea
                            </button>
                        )}
                    </div>
                </div>

                {/* Formulario */}
                {showForm && (
                    <TaskForm
                        onSubmit={handleSubmitTask}
                        taskToEdit={editingTask}
                        onCancel={handleCancelForm}
                    />
                )}

                {/* Filtros */}
                <FilterBar
                    selectedFilters={selectedFilters}
                    onFilterToggle={handleFilterToggle}
                    taskCounts={taskCounts}
                />

                {/* Lista de tareas */}
                <div className="space-y-4">
                    {filteredTasks.length === 0 ? (
                        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-medium text-gray-600 mb-2">No hay tareas</h3>
                            <p className="text-gray-500">
                                {selectedFilters.length > 0
                                    ? 'No hay tareas con los filtros seleccionados'
                                    : 'Crea tu primera tarea para comenzar'}
                            </p>
                        </div>
                    ) : (
                        filteredTasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onToggleComplete={handleToggleComplete}
                                onDelete={handleDeleteTask}
                                onEdit={handleEditTask}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;