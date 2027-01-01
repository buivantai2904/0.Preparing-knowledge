package com.example.controller;

import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.dto.requests.CreateTaskRequest;
import com.example.dto.responses.TaskResponse;
import com.example.entity.TaskEntity;
import com.example.service.TaskService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;





@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService){
        this.taskService = taskService;
    }

    @GetMapping("/message")
    public String getTaskMessage() {
        return taskService.getTaskMessage();
    }
    
    @GetMapping
    public List<TaskEntity> getAllTasks() {
        return taskService.getAllTasks();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<TaskEntity> getTaskById(@PathVariable("id") long id){
        return taskService.getTaskById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(@RequestBody @Valid CreateTaskRequest request) {        
        TaskResponse taskCreate = taskService.createTask(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(taskCreate);
    }

    @GetMapping("/filter")
    public ResponseEntity<List<TaskEntity>> getTasckByStatus(@RequestParam("status") String status) {
        return ResponseEntity.ok(taskService.getTaskByStatus(status));
    }
    
    
}
