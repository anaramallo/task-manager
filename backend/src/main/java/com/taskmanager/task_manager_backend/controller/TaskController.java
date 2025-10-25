package com.taskmanager.task_manager_backend.controller;

import com.taskmanager.task_manager_backend.model.Task;
import com.taskmanager.task_manager_backend.service.TaskService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TaskController {

  private final TaskService taskService;

  //GET /tasks - obtener todas las tareas
  @GetMapping
  public ResponseEntity<List<Task>> getAllTasks(@RequestParam(required = false) String category) {
    if (category != null && !category.isEmpty()) {
      return ResponseEntity.ok(taskService.getTasksByCategory(category));
    }
    return ResponseEntity.ok(taskService.getAllTasks());
  }

  //GET /tasks/{id} - obtener una tarea por id
  @GetMapping("/{id}")
  public ResponseEntity<Task> getTaskById(@PathVariable String id){
    return taskService.getTaskById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  //POST /tasks - Crear una nueva tarea
  @PostMapping
  public ResponseEntity<Task> createTask(@Valid @RequestBody Task task){
    Task createdTask = taskService.createTask(task);
    return ResponseEntity.status(HttpStatus.CREATED).body(createdTask);
  }

  //PUT /tasks/{id} - Actualizar tarea
  @PutMapping("/{id}")
  public ResponseEntity<Task> updateTask(
      @PathVariable String id,
      @Valid @RequestBody Task taskDetails) {

    try {
      Task updatedTask = taskService.updateTask(id, taskDetails);
      return ResponseEntity.ok(updatedTask);
    } catch (RuntimeException e) {
      return ResponseEntity.notFound().build();
    }
  }

  //DELETE /tasks/{id} - Eliminar tarea
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteTask(@PathVariable String id){
    taskService.deleteTask(id);
    return ResponseEntity.noContent().build();
  }

  //PATCH /tasks/{id}/toggle - Cambiar estado completado
  @PatchMapping("/{id}/toggle")
  public ResponseEntity<Task> toggleCompleted(@PathVariable String id){
    try {
      Task updatedTask = taskService.toggleCompleted(id);
      return ResponseEntity.ok(updatedTask);
    } catch (RuntimeException e) {
      return ResponseEntity.notFound().build();
    }
  }
}