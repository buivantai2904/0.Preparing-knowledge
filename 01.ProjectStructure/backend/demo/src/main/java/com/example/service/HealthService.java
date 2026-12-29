package com.example.service;

import org.springframework.stereotype.Service;

@Service
public class HealthService {
    public String getStatus(){
        return "Task API is running";
    }
}
