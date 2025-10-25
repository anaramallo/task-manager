package com.taskmanager.task_manager_backend.service;

import com.taskmanager.task_manager_backend.model.Task;
import com.taskmanager.task_manager_backend.repository.TaskRepository;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TaskService {

  private final TaskRepository taskRepository;

  //obtener todas las tareas
  public List<Task> getAllTasks() {
    return taskRepository.findAll();
  }

  //Obtener tareas por categoría
  public List<Task> getTasksByCategory(String category) {
    return taskRepository.findByCategory(category);
  }

  //Obtener una tarea por id
  public Optional<Task> getTaskById(String id) {
    return taskRepository.findById(id);
  }

  //Crear una tarea (por defecto, no completada)
  public Task createTask(Task task) {
    task.setCompleted(false);
    return taskRepository.save(task);
  }

  //Actualizar una tarea existente
  public Task updateTask(String id, Task taskDetails) {
    Task task = taskRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Tarea no encontrada con id: " +id));

    task.setTitle(taskDetails.getTitle());
    task.setDescription(taskDetails.getDescription());
    task.setCategory(taskDetails.getCategory());
    task.setPriority(taskDetails.getPriority());
    task.setDueDate(taskDetails.getDueDate());
    task.setCompleted(taskDetails.isCompleted());

    return taskRepository.save(task);
  }

  //Eliminar una tarea
  public void deleteTask(String id) {
    taskRepository.deleteById(id);
  }

  //Cambiar estado de completado
  public Task toggleCompleted(String id) {
    Task task = taskRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Tarea no encontrada con id: " +id));

    task.setCompleted(!task.isCompleted());
    return taskRepository.save(task);
  }







}
