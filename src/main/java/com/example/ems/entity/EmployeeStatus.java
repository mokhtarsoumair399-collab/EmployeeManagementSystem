package com.example.ems.entity;

/**
 * Represents whether an employee is currently active in the organization.
 */
public enum EmployeeStatus {
    /**
     * Employee is currently working or available in the organization.
     */
    ACTIVE,

    /**
     * Employee is no longer active, but the record is kept for history.
     */
    INACTIVE
}
