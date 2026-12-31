package com.example.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.entity.TaskEntity;

@Service
public class TaskService {
    private final List<TaskEntity> tasks = new ArrayList<>();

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

    public TaskEntity createTask(TaskEntity task){
        task.setId((long) tasks.size() + 1);
        tasks.add(task);
        return task;
    } 

    public List<TaskEntity> getTaskByStatus(String status){
        if(tasks == null || status == null){
            return Collections.emptyList();
        }
        return tasks.stream().filter(e->status.equalsIgnoreCase(e.getStatus())).collect(Collectors.toList());
    }

    public String getTaskMessage(){
        return "Welcome to Task Management App";
    }
}
