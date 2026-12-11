package com.edulearn.common;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final MongoTemplate mongoTemplate;

    public HealthController(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> checkHealth() {
        Map<String, Object> status = new HashMap<>();
        status.put("status", "UP");
        status.put("service", "EduLearn LMS Backend");
        status.put("version", "1.0.0");

        try {
            boolean dbConnected = mongoTemplate.getDb() != null;
            status.put("database", dbConnected ? "CONNECTED" : "DISCONNECTED");
            status.put("databaseName", mongoTemplate.getDb().getName());
        } catch (Exception e) {
            status.put("database", "ERROR: " + e.getMessage());
        }

        return ResponseEntity.ok(ApiResponse.ok("System healthy", status));
    }
}
