import { Task } from '../types/Task';

interface TaskCardProps {
    task: Task;
    onToggleComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (task: Task) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete, onEdit }: TaskCardProps) {
    const priorityColors = {
        alta: 'bg-red-100 text-red-800 border-red-300',
        media: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        baja: 'bg-green-100 text-green-800 border-green-300'
    };

    const categoryLabels = {
        trabajo: 'Trabajo',
        universidad: 'Universidad',
        PREDA: 'PREDA',
        FSD: 'FSD'
    };

    return (
        <div className={`bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow ${
            task.completed ? 'opacity-60' : ''
        }`}>
            <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                    onClick={() => onToggleComplete(task.id!)}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        task.completed
                            ? 'bg-indigo-600 border-indigo-600'
                            : 'border-gray-300 hover:border-indigo-400'
                    }`}
                >
                    {task.completed && (
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                </button>

                {/* Contenido */}
                <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                        <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {task.title}
                        </h3>

                        {/* Badges de categoría y prioridad */}
                        <div className="flex gap-2">
              <span className="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded">
                {categoryLabels[task.category]}
              </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded border ${priorityColors[task.priority]}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
                        </div>
                    </div>

                    {task.description && (
                        <p className="text-gray-600 mb-3">{task.description}</p>
                    )}

                    {/* Fecha límite */}
                    {task.dueDate && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Fecha límite: {new Date(task.dueDate).toLocaleDateString('es-ES')}</span>
                        </div>
                    )}

                    {/* Botones de acción */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(task)}
                            className="px-3 py-1 text-sm text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded transition-colors"
                        >
                            Editar
                        </button>
                        <button
                            onClick={() => onDelete(task.id!)}
                            className="px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}