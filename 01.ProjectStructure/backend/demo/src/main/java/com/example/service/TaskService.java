package com.example.service;

import org.springframework.stereotype.Service;

@Service
public class TaskService {
    public String getTaskMessage(){
        return "Welcome to Task Management App";
    }
}
