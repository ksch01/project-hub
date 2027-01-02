package io.github.ksch01.projecthub.controller;

import io.github.ksch01.projecthub.dto.*;
import io.github.ksch01.projecthub.entity.Session;
import io.github.ksch01.projecthub.entity.User;
import io.github.ksch01.projecthub.exception.MalformedHeaderException;
import io.github.ksch01.projecthub.repository.UserRepository;
import io.github.ksch01.projecthub.service.SessionService;
import io.github.ksch01.projecthub.exception.UnauthorizedException;
import io.github.ksch01.projecthub.service.UserService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.Arrays;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SessionService sessionService;

    public UserController(
            UserService userService,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            SessionService sessionService
    ) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.sessionService = sessionService;
    }

    private String getDeviceId(HttpServletRequest httpRequest) {
        String deviceId = httpRequest.getHeader("X-Device-Id");
        if (deviceId == null || deviceId.isEmpty()) throw new MalformedHeaderException("Missing X-Device-Id header");
        return deviceId;
    }

    private String getRefreshToken(HttpServletRequest httpRequest) {
        return Arrays.stream(
                Optional.ofNullable(httpRequest.getCookies())
                        .orElse(new Cookie[0])
                )
                .filter(cookie -> "refresh_token".equals(cookie.getName()))
                .map(Cookie::getValue)
                .findFirst()
                .orElseThrow(() -> new UnauthorizedException("Missing refresh token"));
    }

    private ResponseEntity.BodyBuilder setRefreshToken(ResponseEntity.BodyBuilder response, String refreshToken, Duration duration) {
        ResponseCookie cookie = ResponseCookie.from(
                        "refresh_token",
                        refreshToken
                )
                .httpOnly(true)
                .secure(true)
                .sameSite("Lax")
                .path("/api/auth")
                .maxAge(duration)
                .build();

        return response.header(HttpHeaders.SET_COOKIE, cookie.toString());
    }

    private ResponseEntity<Object> getSessionResponse(SessionService.Tokens sessionTokens, User user) {
        ResponseEntity.BodyBuilder response = ResponseEntity.status(HttpStatus.OK);
        return setRefreshToken(response, sessionTokens.refreshToken(), SessionService.SESSION_DURATION)
                .body(new AuthResponse(sessionTokens.accessToken(), new UserDto(user)));
    }

    @PostMapping("/create")
    ResponseEntity<Object> createUser(@RequestBody @Valid CreateUserRequest createUserRequest, HttpServletRequest httpRequest) {
        String deviceId = getDeviceId(httpRequest);

        User persisted = userRepository.findByEmail(createUserRequest.email());

        if (persisted != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        User user = new User();
        user.setEmail(createUserRequest.email());
        user.setName(createUserRequest.name());
        user.setPassword(passwordEncoder.encode(createUserRequest.password()));

        persisted = userRepository.save(user);

        SessionService.Tokens sessionTokens = sessionService.initSession(persisted, deviceId);

        return getSessionResponse(sessionTokens, persisted);
    }

    @PostMapping("/login")
    ResponseEntity<Object> loginUser(@RequestBody @Valid LoginUserRequest loginUserRequest, HttpServletRequest httpRequest) {
        User persisted = userRepository.findByEmail(loginUserRequest.email());
        if (persisted == null || !passwordEncoder.matches(loginUserRequest.password(), persisted.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String deviceId = getDeviceId(httpRequest);
        SessionService.Tokens sessionTokens = sessionService.initSession(persisted, deviceId);

        return getSessionResponse(sessionTokens, persisted);
    }

    @PostMapping("/refresh")
    ResponseEntity<Object> refreshAuth(HttpServletRequest httpRequest) {
        String deviceId = getDeviceId(httpRequest);
        String refreshToken = getRefreshToken(httpRequest);

        SessionService.Refresh sessionRefresh = sessionService.refreshSession(refreshToken, deviceId);

        return getSessionResponse(sessionRefresh.tokens(), sessionRefresh.user());
    }

    @PostMapping("/logout")
    ResponseEntity<Object> logoutUser(HttpServletRequest httpRequest) {
        sessionService.revokeSession(getRefreshToken(httpRequest));
        ResponseEntity.BodyBuilder response = ResponseEntity.status(HttpStatus.OK);
        return setRefreshToken(response, "", Duration.ZERO).build();
    }

    @PostMapping("/delete")
    ResponseEntity<Object> deleteUser(@RequestBody @Valid DeleteUserRequest deleteUserRequest, HttpServletRequest httpRequest) {
        Session session = sessionService.getSession(getRefreshToken(httpRequest), getDeviceId(httpRequest));
        if (session == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = session.getUser();
        if (user == null || !passwordEncoder.matches(deleteUserRequest.password(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        userService.deleteUser(user.getId());

        ResponseEntity.BodyBuilder response = ResponseEntity.status(HttpStatus.OK);
        return setRefreshToken(response, "", Duration.ZERO).build();
    }
}
