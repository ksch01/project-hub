package io.github.ksch01.projecthub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DeleteUserRequest(
        @NotBlank
        @Size(min = 10, max = 72)
        String password
) {
}
