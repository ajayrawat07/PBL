package com.edulearn;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class EduLearnApplication {

    public static void main(String[] args) {
        SpringApplication.run(EduLearnApplication.class, args);
    }
}
