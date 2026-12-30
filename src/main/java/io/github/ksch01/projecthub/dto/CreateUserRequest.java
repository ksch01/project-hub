package io.github.ksch01.projecthub.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateUserRequest(
    @NotBlank
    @Email
    String email,

    @NotBlank
    @Size(max = 64)
    String name,

    @NotBlank
    @Size(min = 10, max = 72)
    String password
) { }
