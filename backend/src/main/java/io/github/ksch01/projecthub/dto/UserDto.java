package io.github.ksch01.projecthub.dto;

import io.github.ksch01.projecthub.entity.User;

public record UserDto(
        long id,
        String email,
        String name
) {
    public UserDto(User user) {
        this(user.getId(), user.getEmail(), user.getName());
    }
}
