package com.example.ems.exception;

/**
 * Thrown when a create or update request would violate a unique business rule,
 * such as duplicate employee email or duplicate department name.
 *
 * GlobalExceptionHandler converts this exception into HTTP 409.
 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}
