export interface Task {
    id?: string;
    title: string;
    description?: string;
    category: 'trabajo' | 'universidad' | 'PREDA' | 'FSD';
    priority: 'alta' | 'media' | 'baja';
    dueDate?: string;
    completed: boolean;
    createdAt?: string;
    updatedAt?: string;
}