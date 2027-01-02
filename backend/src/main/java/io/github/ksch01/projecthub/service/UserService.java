package io.github.ksch01.projecthub.service;

import io.github.ksch01.projecthub.repository.SessionRepository;
import io.github.ksch01.projecthub.repository.UserRepository;
import jakarta.persistence.EntityManager;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;
    private final EntityManager entityManager;

    public UserService (
        SessionRepository sessionRepository,
        UserRepository userRepository,
        EntityManager entityManager
    ) {
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
        this.entityManager = entityManager;
    }

    @Transactional
    public void deleteUser(Long userId) {
        sessionRepository.deleteAllByUserId(userId);
        userRepository.deleteById(userId);
        entityManager.clear();
    }
}
