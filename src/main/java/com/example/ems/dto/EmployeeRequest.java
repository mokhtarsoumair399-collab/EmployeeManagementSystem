package com.example.ems.dto;

import com.example.ems.entity.EmployeeStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request body used when creating or updating an employee.
 *
 * The department is referenced by id because the client should not submit an
 * entire Department entity inside the employee payload.
 */
public record EmployeeRequest(
        /*
         * Required text fields use @NotBlank so empty strings are rejected.
         */
        @NotBlank(message = "First name is required")
        @Size(max = 80, message = "First name must be at most 80 characters")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 80, message = "Last name must be at most 80 characters")
        String lastName,

        /*
         * @Email validates the basic email format; uniqueness is checked in the
         * service and enforced by the database.
         */
        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        @Size(max = 160, message = "Email must be at most 160 characters")
        String email,

        /*
         * Phone number is optional. The regular expression allows an empty value
         * or a common international phone-number shape.
         */
        @Pattern(regexp = "^$|^[+]?[0-9 .()\\-]{7,30}$", message = "Phone number must be valid")
        String phoneNumber,

        @NotBlank(message = "Position is required")
        @Size(max = 120, message = "Position must be at most 120 characters")
        String position,

        /*
         * BigDecimal is used for money. Salary must be present and positive.
         */
        @NotNull(message = "Salary is required")
        @DecimalMin(value = "0.0", inclusive = false, message = "Salary must be greater than zero")
        BigDecimal salary,

        /*
         * The service uses this id to load the Department entity from the
         * database and attach it to the employee.
         */
        @NotNull(message = "Department id is required")
        Long departmentId,

        /*
         * Hire date must not be in the future.
         */
        @NotNull(message = "Hire date is required")
        @PastOrPresent(message = "Hire date cannot be in the future")
        LocalDate hireDate,

        /*
         * Status is required so every employee has an explicit lifecycle state.
         */
        @NotNull(message = "Employee status is required")
        EmployeeStatus status
) {
}
