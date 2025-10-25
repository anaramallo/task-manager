package com.taskmanager.task_manager_backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Data // lombok genera get y set, toString, equals y hashCode
@NoArgsConstructor //genera constr vacío
@AllArgsConstructor //genera constr con todos los param
@Document(collection = "tasks")
public class Task {

  @Id
  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  private String id;

  @NotBlank(message = "El título es obligatorio")
  @Size(max = 200, message = "El título no puede tener más de 200 caracteres")
  @Field("title")
  private String title;

  @Size(max = 1000, message = "La descripción no puede tener más de 1000 caracteres")
  @Field("description")
  private String description;

  @NotBlank(message = "La categoría es obligatoria")
  @Pattern(regexp = "trabajo|universidad|FSD|PREDA",
      message = "Categoría inválida. Debe ser: trabajo, universidad, FSD o PREDA")
  @Field("category")
  private String category;

  @NotBlank(message = "La prioridad es obligatoria")
  @Pattern(regexp = "alta|media|baja",
      message = "Prioridad inválida. Debe ser: alta, media o baja")
  @Field("priority")
  private String priority;

  @Field("dueDate")
  private LocalDate dueDate;

  @Field("completed")
  private boolean completed = false;
}
