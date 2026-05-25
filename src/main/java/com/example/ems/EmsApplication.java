package com.example.ems;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EmsApplication {

    /**
     * Application entry point.
     *
     * Spring Boot starts here, scans the com.example.ems package, creates beans,
     * configures the web server, and starts listening for HTTP requests.
     */
    public static void main(String[] args) {
        SpringApplication.run(EmsApplication.class, args);
    }
}
