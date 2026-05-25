package com.example.ems.service.impl;

import com.example.ems.dto.DepartmentRequest;
import com.example.ems.dto.DepartmentResponse;
import com.example.ems.entity.Department;
import com.example.ems.exception.DuplicateResourceException;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.service.DepartmentService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    /**
     * Repository used to read and write departments from the database.
     */
    private final DepartmentRepository departmentRepository;

    /**
     * Creates a department after checking the business rule that department
     * names must be unique.
     */
    @Override
    public DepartmentResponse create(DepartmentRequest request) {
        if (departmentRepository.existsByNameIgnoreCase(request.name())) {
            throw new DuplicateResourceException("Department already exists with name: " + request.name());
        }
        Department department = Department.builder()
                .name(request.name().trim())
                .description(request.description())
                .build();
        Department saved = departmentRepository.save(department);
        log.info("Created department id={} name={}", saved.getId(), saved.getName());
        return toResponse(saved);
    }

    /**
     * Returns one department by id.
     *
     * readOnly = true tells Spring/Hibernate that this transaction only reads
     * data, which can avoid unnecessary persistence work.
     */
    @Override
    @Transactional(readOnly = true)
    public DepartmentResponse getById(Long id) {
        return toResponse(findDepartment(id));
    }

    /**
     * Returns every department as response DTOs.
     */
    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> getAll() {
        return departmentRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    /**
     * Updates department fields after checking that the new name is not already
     * used by another department.
     */
    @Override
    public DepartmentResponse update(Long id, DepartmentRequest request) {
        Department department = findDepartment(id);

        /*
         * If a department with the requested name exists and it is not this same
         * record, the update would create a duplicate.
         */
        departmentRepository.findByNameIgnoreCase(request.name())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateResourceException("Department already exists with name: " + request.name());
                });

        department.setName(request.name().trim());
        department.setDescription(request.description());
        Department saved = departmentRepository.save(department);
        log.info("Updated department id={}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Deletes a department after confirming it exists.
     */
    @Override
    public void delete(Long id) {
        Department department = findDepartment(id);
        departmentRepository.delete(department);
        log.info("Deleted department id={}", id);
    }

    /**
     * Shared lookup helper.
     *
     * Throwing ResourceNotFoundException here keeps all missing-department
     * behavior consistent across create, read, update, and delete operations.
     */
    private Department findDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    /**
     * Converts a Department JPA entity into the DTO returned by the REST API.
     */
    private DepartmentResponse toResponse(Department department) {
        return new DepartmentResponse(department.getId(), department.getName(), department.getDescription());
    }
}
