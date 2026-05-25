package com.example.ems.exception;

/**
 * Thrown when an API asks for a database record that does not exist.
 *
 * GlobalExceptionHandler converts this exception into HTTP 404.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
