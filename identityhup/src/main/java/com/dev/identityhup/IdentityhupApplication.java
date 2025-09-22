package com.dev.identityhup;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class IdentityhupApplication {

	public static void main(String[] args) {
		SpringApplication.run(IdentityhupApplication.class, args);
	}

}
