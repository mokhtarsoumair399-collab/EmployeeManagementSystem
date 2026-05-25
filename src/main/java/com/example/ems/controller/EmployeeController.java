package com.example.ems.controller;

import com.example.ems.dto.EmployeeRequest;
import com.example.ems.dto.EmployeeResponse;
import com.example.ems.service.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URI;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/v1/employees")
@RequiredArgsConstructor
@Tag(name = "Employees", description = "Employee management APIs")
public class EmployeeController {

    /**
     * Service that contains employee business logic.
     */
    private final EmployeeService employeeService;

    /**
     * POST /api/v1/employees
     *
     * Creates an employee and returns HTTP 201 Created with a Location header.
     * @Valid triggers validation annotations on EmployeeRequest.
     */
    @PostMapping
    @Operation(summary = "Create an employee")
    public ResponseEntity<EmployeeResponse> create(@Valid @RequestBody EmployeeRequest request) {
        EmployeeResponse response = employeeService.create(request);
        return ResponseEntity.created(URI.create("/api/v1/employees/" + response.id())).body(response);
    }

    /**
     * GET /api/v1/employees/{id}
     *
     * Returns one employee by id.
     */
    @GetMapping("/{id}")
    @Operation(summary = "Get an employee by id")
    public ResponseEntity<EmployeeResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getById(id));
    }

    /**
     * GET /api/v1/employees?page=0&size=20&sort=lastName,asc
     *
     * Returns employees using Spring Data pagination and sorting.
     */
    @GetMapping
    @Operation(summary = "List employees with pagination and sorting")
    public ResponseEntity<Page<EmployeeResponse>> getAll(
            @PageableDefault(size = 20, sort = "id", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ResponseEntity.ok(employeeService.getAll(pageable));
    }

    /**
     * GET /api/v1/employees/search?name=sara&email=example&department=finance
     *
     * All filters are optional. Pagination and sorting still work on search
     * results.
     */
    @GetMapping("/search")
    @Operation(summary = "Search employees by name, email, or department")
    public ResponseEntity<Page<EmployeeResponse>> search(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String department,
            @PageableDefault(size = 20, sort = "id", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ResponseEntity.ok(employeeService.search(name, email, department, pageable));
    }

    /**
     * PUT /api/v1/employees/{id}
     *
     * Replaces editable employee fields.
     */
    @PutMapping("/{id}")
    @Operation(summary = "Update an employee")
    public ResponseEntity<EmployeeResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequest request
    ) {
        return ResponseEntity.ok(employeeService.update(id, request));
    }

    /**
     * DELETE /api/v1/employees/{id}
     *
     * Deletes an employee and returns HTTP 204 No Content.
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete an employee")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        employeeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
