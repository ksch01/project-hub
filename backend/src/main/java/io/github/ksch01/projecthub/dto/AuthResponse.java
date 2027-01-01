package io.github.ksch01.projecthub.dto;

public record AuthResponse(
    String accessToken,
    UserDto user
) {
}
