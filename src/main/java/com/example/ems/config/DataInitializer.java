package com.example.ems.config;

import com.example.ems.entity.Department;
import com.example.ems.entity.Employee;
import com.example.ems.entity.EmployeeStatus;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.repository.EmployeeRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Configuration
@Profile("dev")
@RequiredArgsConstructor
public class DataInitializer {

    /**
     * Loads sample departments and employees when the dev profile starts.
     *
     * This bean is disabled in prod because the class is annotated with
     * @Profile("dev").
     */
    @Bean
    @Transactional
    CommandLineRunner seedData(DepartmentRepository departmentRepository, EmployeeRepository employeeRepository) {
        return args -> {
            /*
             * Avoid inserting duplicate sample data if the database already has
             * records.
             */
            if (departmentRepository.count() > 0 || employeeRepository.count() > 0) {
                log.debug("Skipping sample data initialization because data already exists");
                return;
            }

            /*
             * Create department entities first because employees reference them
             * through the department_id foreign key.
             */
            Department engineering = Department.builder()
                    .name("Engineering")
                    .description("Builds and maintains product platforms")
                    .build();
            Department humanResources = Department.builder()
                    .name("Human Resources")
                    .description("Handles employee operations and people programs")
                    .build();
            Department finance = Department.builder()
                    .name("Finance")
                    .description("Manages accounting, planning, and payroll")
                    .build();

            departmentRepository.saveAll(List.of(engineering, humanResources, finance));

            /*
             * Insert a few employees so the API has useful data immediately when
             * running locally with H2.
             */
            employeeRepository.saveAll(List.of(
                    Employee.builder()
                            .firstName("Amina")
                            .lastName("Bennani")
                            .email("amina.bennani@example.com")
                            .phoneNumber("+212 600 111 222")
                            .position("Senior Backend Engineer")
                            .salary(new BigDecimal("92000.00"))
                            .department(engineering)
                            .hireDate(LocalDate.of(2021, 4, 12))
                            .status(EmployeeStatus.ACTIVE)
                            .build(),
                    Employee.builder()
                            .firstName("Youssef")
                            .lastName("El Idrissi")
                            .email("youssef.elidrissi@example.com")
                            .phoneNumber("+212 600 333 444")
                            .position("HR Manager")
                            .salary(new BigDecimal("78000.00"))
                            .department(humanResources)
                            .hireDate(LocalDate.of(2020, 9, 1))
                            .status(EmployeeStatus.ACTIVE)
                            .build(),
                    Employee.builder()
                            .firstName("Sara")
                            .lastName("Mansouri")
                            .email("sara.mansouri@example.com")
                            .phoneNumber("+212 600 555 666")
                            .position("Financial Analyst")
                            .salary(new BigDecimal("69000.00"))
                            .department(finance)
                            .hireDate(LocalDate.of(2022, 2, 14))
                            .status(EmployeeStatus.INACTIVE)
                            .build()
            ));

            log.info("Initialized sample departments and employees");
        };
    }
}
