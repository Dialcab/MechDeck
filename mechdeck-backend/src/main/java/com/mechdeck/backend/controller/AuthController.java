package com.mechdeck.backend.controller;

import com.mechdeck.backend.dto.AuthResponse;
import com.mechdeck.backend.dto.LoginRequest;
import com.mechdeck.backend.dto.RegisterRequest;
import com.mechdeck.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return new AuthResponse(authService.register(request));
    }

    @PostMapping("/login")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse login(@RequestBody LoginRequest request) {
        return new AuthResponse(authService.login(request.email(), request.password()));
    }

}
