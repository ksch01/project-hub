package io.github.ksch01.projecthub.repository;

import io.github.ksch01.projecthub.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SessionRepository extends JpaRepository<Session, Long> {
    Session findByUserIdAndDeviceId(Long userId, String deviceId);
    Session findByToken(String token);

    @Modifying
    @Query(value = "DELETE FROM session WHERE user_id = :userId", nativeQuery = true)
    void deleteAllByUserId(@Param("userId") Long userId);
}
