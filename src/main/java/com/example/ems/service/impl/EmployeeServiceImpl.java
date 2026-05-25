package com.example.ems.service.impl;

import com.example.ems.dto.DepartmentResponse;
import com.example.ems.dto.EmployeeRequest;
import com.example.ems.dto.EmployeeResponse;
import com.example.ems.entity.Department;
import com.example.ems.entity.Employee;
import com.example.ems.exception.DuplicateResourceException;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.repository.EmployeeRepository;
import com.example.ems.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    /**
     * Repository used for employee database operations.
     */
    private final EmployeeRepository employeeRepository;

    /**
     * Repository used to validate and load the department assigned to employees.
     */
    private final DepartmentRepository departmentRepository;

    /**
     * Creates a new employee.
     *
     * This method performs business validation that needs the database:
     * duplicate email checks and department existence checks.
     */
    @Override
    public EmployeeResponse create(EmployeeRequest request) {
        if (employeeRepository.existsByEmailIgnoreCase(request.email())) {
            throw new DuplicateResourceException("Employee already exists with email: " + request.email());
        }

        /*
         * The request contains only departmentId. We load the real Department
         * entity so JPA can persist the foreign-key relationship.
         */
        Department department = findDepartment(request.departmentId());
        Employee employee = Employee.builder()
                .firstName(request.firstName().trim())
                .lastName(request.lastName().trim())
                .email(request.email().trim().toLowerCase())
                .phoneNumber(normalizeNullable(request.phoneNumber()))
                .position(request.position().trim())
                .salary(request.salary())
                .department(department)
                .hireDate(request.hireDate())
                .status(request.status())
                .build();

        Employee saved = employeeRepository.save(employee);
        log.info("Created employee id={} email={}", saved.getId(), saved.getEmail());
        return toResponse(saved);
    }

    /**
     * Returns one employee by id.
     */
    @Override
    @Transactional(readOnly = true)
    public EmployeeResponse getById(Long id) {
        return toResponse(findEmployee(id));
    }

    /**
     * Returns employees with pagination and sorting controlled by the
     * controller's Pageable argument.
     */
    @Override
    @Transactional(readOnly = true)
    public Page<EmployeeResponse> getAll(Pageable pageable) {
        return employeeRepository.findAll(pageable).map(this::toResponse);
    }

    /**
     * Searches employees using optional filters.
     *
     * Blank strings are converted to null so the repository query can ignore
     * empty filters.
     */
    @Override
    @Transactional(readOnly = true)
    public Page<EmployeeResponse> search(String name, String email, String department, Pageable pageable) {
        return employeeRepository.search(
                normalizeSearch(name),
                normalizeSearch(email),
                normalizeSearch(department),
                pageable
        ).map(this::toResponse);
    }

    /**
     * Updates every editable employee field after validating email uniqueness
     * and department existence.
     */
    @Override
    public EmployeeResponse update(Long id, EmployeeRequest request) {
        Employee employee = findEmployee(id);
        if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(request.email(), id)) {
            throw new DuplicateResourceException("Employee already exists with email: " + request.email());
        }

        Department department = findDepartment(request.departmentId());
        employee.setFirstName(request.firstName().trim());
        employee.setLastName(request.lastName().trim());
        employee.setEmail(request.email().trim().toLowerCase());
        employee.setPhoneNumber(normalizeNullable(request.phoneNumber()));
        employee.setPosition(request.position().trim());
        employee.setSalary(request.salary());
        employee.setDepartment(department);
        employee.setHireDate(request.hireDate());
        employee.setStatus(request.status());

        Employee saved = employeeRepository.save(employee);
        log.info("Updated employee id={}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Deletes an employee after confirming the employee exists.
     */
    @Override
    public void delete(Long id) {
        Employee employee = findEmployee(id);
        employeeRepository.delete(employee);
        log.info("Deleted employee id={}", id);
    }

    /**
     * Loads an employee with its department or throws a 404-friendly exception.
     */
    private Employee findEmployee(Long id) {
        return employeeRepository.findWithDepartmentById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    /**
     * Loads a department by id or throws a 404-friendly exception.
     */
    private Department findDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    /**
     * Converts blank search parameters into null.
     *
     * The repository query treats null as "do not filter by this field".
     */
    private String normalizeSearch(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }

    /**
     * Converts blank optional values into null before storing them.
     */
    private String normalizeNullable(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }

    /**
     * Converts an Employee JPA entity into the response DTO returned by the API.
     *
     * The nested department DTO gives clients useful department data without
     * exposing the full JPA object graph.
     */
    private EmployeeResponse toResponse(Employee employee) {
        Department department = employee.getDepartment();
        DepartmentResponse departmentResponse = new DepartmentResponse(
                department.getId(),
                department.getName(),
                department.getDescription()
        );
        return new EmployeeResponse(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getPhoneNumber(),
                employee.getPosition(),
                employee.getSalary(),
                departmentResponse,
                employee.getHireDate(),
                employee.getStatus()
        );
    }
}
