package io.github.ksch01.projecthub.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginUserRequest(
        @NotBlank
        @Email
        String email,

        @NotBlank
        @Size(min = 10, max = 72)
        String password
) {
}
