package com.example.ems.dto;

/**
 * Response DTO returned to API clients for department data.
 *
 * Returning DTOs instead of JPA entities keeps the API contract separate from
 * the database model.
 */
public record DepartmentResponse(
        Long id,
        String name,
        String description
) {
}
