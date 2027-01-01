package com.example.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.dto.requests.CreateTaskRequest;
import com.example.dto.responses.TaskResponse;
import com.example.entity.TaskEntity;

@Service
public class TaskService {
    private final List<TaskEntity> tasks = new ArrayList<>();
    private long nextId = 3;
    public TaskService(){
        tasks.add(new TaskEntity(
        1,
        "Learn Spring Boot",
        "Learn REST API",
        "TODO",
        "HIGH"
        ));
        tasks.add(new TaskEntity(
        2,
        "Learn React Native",
        "Learn Navigation",
        "IN_PROGRESS",
        "MEDIUM"
        ));
    }

    public List<TaskEntity> getAllTasks(){
        return new ArrayList<>(tasks);
    }

    public Optional<TaskEntity> getTaskById(long id){
        return tasks.stream().filter(e->Objects.equals(e.getId(), id)).findFirst();
    }

    public TaskResponse createTask(CreateTaskRequest request){
        TaskEntity task = new TaskEntity();
        task.setId(nextId++);
        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setStatus("TODO");
        task.setPriority(request.priority());
        tasks.add(task);
        return new TaskResponse(task.getId(), task.getTitle(), task.getDescription(), task.getStatus(), task.getPriority());
    } 

    public List<TaskEntity> getTaskByStatus(String status){
        if(tasks == null || status == null){
            return Collections.emptyList();
        }
        return tasks.stream().filter(e->status.equalsIgnoreCase(e.getStatus())).toList();
    }

    public String getTaskMessage(){
        return "Welcome to Task Management App";
    }
}
