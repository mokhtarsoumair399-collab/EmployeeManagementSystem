package com.example.ems.repository;

import com.example.ems.entity.Employee;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

/**
 * Database access layer for Employee records.
 *
 * Extending JpaRepository gives us standard CRUD operations and pagination
 * support without writing SQL for common cases.
 */
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    /**
     * Checks whether an employee exists with the given email, ignoring case.
     * Used before creating a new employee.
     */
    boolean existsByEmailIgnoreCase(String email);

    /**
     * Checks email uniqueness while excluding the employee currently being
     * updated.
     */
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    /**
     * Loads a single employee together with its department.
     *
     * EntityGraph prevents a lazy-loading problem after the transaction closes.
     */
    @EntityGraph(attributePaths = "department")
    Optional<Employee> findWithDepartmentById(Long id);

    /**
     * Loads a paginated list of employees and fetches their departments in the
     * same query plan.
     */
    @EntityGraph(attributePaths = "department")
    Page<Employee> findAll(Pageable pageable);

    /**
     * Searches employees by optional filters.
     *
     * Each filter is ignored when it is null, so the same query can handle name,
     * email, department, or any combination of those filters.
     */
    @EntityGraph(attributePaths = "department")
    @Query("""
            select e from Employee e
            where (:query is null or lower(concat(e.firstName, ' ', e.lastName)) like lower(concat('%', :query, '%'))
                   or lower(e.firstName) like lower(concat('%', :query, '%'))
                   or lower(e.lastName) like lower(concat('%', :query, '%')))
              and (:email is null or lower(e.email) like lower(concat('%', :email, '%')))
              and (:department is null or lower(e.department.name) like lower(concat('%', :department, '%')))
            """)
    Page<Employee> search(
            @Param("query") String query,
            @Param("email") String email,
            @Param("department") String department,
            Pageable pageable
    );
}
