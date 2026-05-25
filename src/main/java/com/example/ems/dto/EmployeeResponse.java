package com.example.ems.dto;

import com.example.ems.entity.EmployeeStatus;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Response DTO returned to API clients for employee data.
 *
 * It includes department details so clients do not need a second request to
 * display the employee's department name.
 */
public record EmployeeResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        String position,
        BigDecimal salary,
        DepartmentResponse department,
        LocalDate hireDate,
        EmployeeStatus status
) {
}
