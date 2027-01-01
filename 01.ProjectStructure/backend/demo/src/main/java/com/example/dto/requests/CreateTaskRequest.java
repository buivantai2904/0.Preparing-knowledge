package com.example.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateTaskRequest(
    @NotBlank(message="Title cannot be blank")
    @Size(max=100, message="Title must be between 1 and 100 characters")
    String title,
    @Size(max=500, message="Description must be less than 500 characters")
    String description,
    @Pattern(regexp = "LOW|HIGH|MEDIUM", message="Priority must be LOW, HIGH or MEDIUM")
    String priority
) {
}
