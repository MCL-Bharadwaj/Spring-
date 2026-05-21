package com.hospital.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginRequest {

    @NotBlank(message = "User ID is required")
    @Size(min = 8, message = "User ID must be at least 8 characters")
    @Pattern(regexp = "^[a-zA-Z0-9]+$", message = "User ID must be alphanumeric")
    private String userId;

    @NotBlank(message = "Password is required")
    @Size(min = 10, message = "Password must be at least 10 characters")
    @Pattern(regexp = "^(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{10,}$", message = "Password must include 1 uppercase, 1 number, and 1 special character")
    private String password;
}
