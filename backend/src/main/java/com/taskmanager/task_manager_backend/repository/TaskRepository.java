package com.taskmanager.task_manager_backend.repository;

import com.taskmanager.task_manager_backend.model.Task;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TaskRepository extends MongoRepository<Task, String> {

  //Métodos personalizados que Spring implementa automáticamente
  List<Task> findByCategory(String category);
  List<Task> findByCompleted(Boolean completed);
  List<Task> findByCategoryAndCompleted(String category, Boolean completed);
}
