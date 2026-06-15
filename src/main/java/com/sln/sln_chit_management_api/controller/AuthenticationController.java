package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.auth.AuthenticationResponse;
import com.sln.sln_chit_management_api.auth.LoginRequest;
import com.sln.sln_chit_management_api.auth.RegisterRequest;
import com.sln.sln_chit_management_api.service.AuthenticationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    @Autowired
    private AuthenticationService authenticationService;

    @PostMapping("/register")
    public AuthenticationResponse register(
            @RequestBody RegisterRequest request) {

        return authenticationService.register(request);
    }

    @PostMapping("/login")
    public AuthenticationResponse login(
            @RequestBody LoginRequest request) {

        return authenticationService.login(request);
    }
}