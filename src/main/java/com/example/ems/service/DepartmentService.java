package com.example.ems.service;

import com.example.ems.dto.DepartmentRequest;
import com.example.ems.dto.DepartmentResponse;
import java.util.List;

/**
 * Business operations for department management.
 *
 * Controllers call this interface instead of talking directly to repositories.
 */
public interface DepartmentService {

    /**
     * Creates a new department.
     */
    DepartmentResponse create(DepartmentRequest request);

    /**
     * Returns one department by id.
     */
    DepartmentResponse getById(Long id);

    /**
     * Returns all departments.
     */
    List<DepartmentResponse> getAll();

    /**
     * Updates an existing department.
     */
    DepartmentResponse update(Long id, DepartmentRequest request);

    /**
     * Deletes a department by id.
     */
    void delete(Long id);
}
