package com.example.ems.service;

import com.example.ems.dto.EmployeeRequest;
import com.example.ems.dto.EmployeeResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Business operations for employee management.
 *
 * The service layer owns validation that requires database lookups, mapping
 * between entities and DTOs, and transaction boundaries.
 */
public interface EmployeeService {

    /**
     * Creates a new employee.
     */
    EmployeeResponse create(EmployeeRequest request);

    /**
     * Returns one employee by id.
     */
    EmployeeResponse getById(Long id);

    /**
     * Returns employees using pagination and sorting from Pageable.
     */
    Page<EmployeeResponse> getAll(Pageable pageable);

    /**
     * Searches employees by optional name, email, and department filters.
     */
    Page<EmployeeResponse> search(String name, String email, String department, Pageable pageable);

    /**
     * Updates an existing employee.
     */
    EmployeeResponse update(Long id, EmployeeRequest request);

    /**
     * Deletes an employee by id.
     */
    void delete(Long id);
}
