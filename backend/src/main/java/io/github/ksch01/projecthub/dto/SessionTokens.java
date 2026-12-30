package io.github.ksch01.projecthub.dto;

public record SessionTokens(
        String accessToken,
        String refreshToken
) {
}
