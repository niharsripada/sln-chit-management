package com.sln.sln_chit_management_api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("SLN Chit Management API")
                        .version("1.0")
                        .description("Chit Fund Management System APIs")
                        .contact(new Contact()
                                .name("Nihar")
                                .email("admin@sln.com")));
    }
}