package io.github.ksch01.projecthub.repository;

import io.github.ksch01.projecthub.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<Session, Long> {
    Session findByUserIdAndDeviceId(Long userId, String deviceId);
    Session findByToken(String token);
}
