package com.pandatpay;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class PandatPayApplication {

    public static void main(String[] args) {
        SpringApplication.run(PandatPayApplication.class, args);
    }
}
