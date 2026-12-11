package com.pandatpay.controller;

import com.pandatpay.dto.HealthResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

@RestController
@RequestMapping("/api/health")
@RequiredArgsConstructor
public class HealthController {

    private final MongoTemplate mongoTemplate;

    @GetMapping
    public ResponseEntity<HealthResponse> checkHealth() {
        String dbStatus = "UP";
        try {
            mongoTemplate.getDb().runCommand(new org.bson.Document("ping", 1));
        } catch (Exception e) {
            dbStatus = "DOWN: " + e.getMessage();
        }

        HealthResponse healthResponse = HealthResponse.builder()
                .status("UP")
                .service("Pandat_Pay Payment Service")
                .timestamp(Instant.now())
                .databaseStatus(dbStatus)
                .build();

        return ResponseEntity.ok(healthResponse);
    }
}
