package com.example.ems.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Request body used when creating or updating a department.
 *
 * Records are a concise way to create immutable DTOs in modern Java.
 */
public record DepartmentRequest(
        /*
         * Bean Validation annotations are checked automatically because
         * controllers use @Valid on request bodies.
         */
        @NotBlank(message = "Department name is required")
        @Size(max = 100, message = "Department name must be at most 100 characters")
        String name,

        /*
         * Description is optional, but when provided it must fit the database
         * column length.
         */
        @Size(max = 500, message = "Department description must be at most 500 characters")
        String description
) {
}
