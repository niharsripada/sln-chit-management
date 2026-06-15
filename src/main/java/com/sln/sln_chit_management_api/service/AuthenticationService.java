package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.auth.AuthenticationResponse;
import com.sln.sln_chit_management_api.auth.LoginRequest;
import com.sln.sln_chit_management_api.auth.RegisterRequest;
import com.sln.sln_chit_management_api.entity.User;
import com.sln.sln_chit_management_api.enums.Role;
import com.sln.sln_chit_management_api.repository.UserRepository;
import com.sln.sln_chit_management_api.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthenticationResponse register(RegisterRequest request) {

        User existingUser =
                userRepository.findByUsername(request.getUsername())
                        .orElse(null);

        if (existingUser != null) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();

        user.setUsername(request.getUsername());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setRole(Role.USER);

        userRepository.save(user);

        String token =
                jwtService.generateToken(user.getUsername());

        return new AuthenticationResponse(token);
    }

    public AuthenticationResponse login(LoginRequest request) {

        User user = userRepository
                .findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("User Not Found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid Password");
        }

        String token =
                jwtService.generateToken(user.getUsername());

        return new AuthenticationResponse(token);
    }
}