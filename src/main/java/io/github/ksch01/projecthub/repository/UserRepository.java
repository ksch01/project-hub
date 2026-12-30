package io.github.ksch01.projecthub.repository;

import io.github.ksch01.projecthub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}
