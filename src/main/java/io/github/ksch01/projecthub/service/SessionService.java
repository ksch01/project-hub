package io.github.ksch01.projecthub.service;

import io.github.ksch01.projecthub.dto.SessionTokens;
import io.github.ksch01.projecthub.entity.Session;
import io.github.ksch01.projecthub.entity.User;
import io.github.ksch01.projecthub.exception.SessionExpiredException;
import io.github.ksch01.projecthub.exception.SessionInvalidException;
import io.github.ksch01.projecthub.repository.SessionRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;

@Service
public class SessionService {

    private static final long SESSION_DURATION = Duration.ofDays(7).toSeconds();

    private final SessionRepository sessionRepository;
    private final JwtEncoder jwtEncoder;

    public SessionService(
            SessionRepository sessionRepository,
            JwtEncoder jwtEncoder
    ) {
        this.sessionRepository = sessionRepository;
        this.jwtEncoder = jwtEncoder;
    }

    private String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            return HexFormat.of().formatHex(
                    digest.digest(token.getBytes(StandardCharsets.UTF_8))
            );
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    public String generateAccessToken(User user, Instant now) {

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("projecthub")
                .subject(user.getId().toString())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(900))
                .build();

        return jwtEncoder.encode(
                JwtEncoderParameters.from(claims)
        ).getTokenValue();
    }

    private String generateRefreshToken() {
        byte[] bytes = new byte[64];
        new SecureRandom().nextBytes(bytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(bytes);
    }

    public SessionTokens initSession(User user, String deviceId) {
        Instant now = Instant.now();

        SessionTokens sessionTokens = new SessionTokens(
                generateAccessToken(user, now),
                generateRefreshToken()
        );

        Session session = sessionRepository.findByUserIdAndDeviceId(user.getId(), deviceId);

        if (session == null) {
            session = new Session();
            session.setDeviceId(deviceId);
            session.setUser(user);
        }

        session.setToken(hashToken(sessionTokens.refreshToken()));
        session.setExpire(now.plusSeconds(SESSION_DURATION));

        sessionRepository.save(session);

        return sessionTokens;
    }

    @Transactional
    public SessionTokens refreshSession(String refreshToken, String deviceId) {
        Session session = sessionRepository.findByToken(hashToken(refreshToken));

        if (session == null || !session.getDeviceId().equals(deviceId)) throw new SessionInvalidException("Session token is invalid.");

        Instant now = Instant.now();

        if (session.getExpire().isBefore(now)) {
            sessionRepository.delete(session);
            throw new SessionExpiredException("Session token is expired.");
        }

        SessionTokens sessionTokens = new SessionTokens(
                generateAccessToken(session.getUser(), now),
                generateRefreshToken()
        );

        session.setToken(hashToken(sessionTokens.refreshToken()));
        session.setExpire(now.plusSeconds(SESSION_DURATION));

        sessionRepository.save(session);

        return sessionTokens;
    }

    public void revokeSession(String refreshToken) {
        Session session = sessionRepository.findByToken(hashToken(refreshToken));

        if (session != null) sessionRepository.delete(session);
    }
}
