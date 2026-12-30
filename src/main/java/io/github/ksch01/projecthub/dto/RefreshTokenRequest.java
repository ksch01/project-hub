package io.github.ksch01.projecthub.dto;

import jakarta.validation.constraints.NotBlank;

public record RefreshTokenRequest(
        @NotBlank
        String token
) {
}
