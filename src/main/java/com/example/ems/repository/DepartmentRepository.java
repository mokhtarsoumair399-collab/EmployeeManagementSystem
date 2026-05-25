package com.example.ems.repository;

import com.example.ems.entity.Department;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Database access layer for Department records.
 *
 * JpaRepository already provides common CRUD methods such as save, findById,
 * findAll, and delete.
 */
public interface DepartmentRepository extends JpaRepository<Department, Long> {

    /**
     * Checks whether a department exists with the given name, ignoring case.
     * Spring Data JPA creates the query automatically from the method name.
     */
    boolean existsByNameIgnoreCase(String name);

    /**
     * Finds a department by name, ignoring case.
     * Optional is used because the department may not exist.
     */
    Optional<Department> findByNameIgnoreCase(String name);
}
