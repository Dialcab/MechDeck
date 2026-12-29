package com.mechdeck.backend.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @NotBlank @Size(max = 30) String username,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 8, max = 72) String password) {}
