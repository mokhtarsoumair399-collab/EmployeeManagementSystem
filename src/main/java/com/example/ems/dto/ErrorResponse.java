package com.example.ems.dto;

import java.time.Instant;
import java.util.Map;

/**
 * Standard error response returned by the global exception handler.
 *
 * Keeping one error shape makes API failures easier for clients to parse.
 */
public record ErrorResponse(
        /*
         * The time the error response was generated.
         */
        Instant timestamp,

        /*
         * Numeric HTTP status code, such as 400 or 404.
         */
        int status,

        /*
         * Short HTTP error phrase, such as Bad Request or Not Found.
         */
        String error,

        /*
         * Human-readable error message.
         */
        String message,

        /*
         * Request URI that caused the error.
         */
        String path,

        /*
         * Field-level validation messages for invalid request bodies.
         * This is null for non-validation errors.
         */
        Map<String, String> validationErrors
) {
}
