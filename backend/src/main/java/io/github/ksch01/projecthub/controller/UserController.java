package io.github.ksch01.projecthub.controller;

import io.github.ksch01.projecthub.dto.CreateUserRequest;
import io.github.ksch01.projecthub.dto.LoginUserRequest;
import io.github.ksch01.projecthub.dto.RefreshTokenRequest;
import io.github.ksch01.projecthub.dto.SessionTokens;
import io.github.ksch01.projecthub.entity.User;
import io.github.ksch01.projecthub.exception.MalformedHeaderException;
import io.github.ksch01.projecthub.repository.UserRepository;
import io.github.ksch01.projecthub.service.SessionService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SessionService sessionService;

    public UserController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            SessionService sessionService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.sessionService = sessionService;
    }

    private String getDeviceId(HttpServletRequest httpRequest) {
        String deviceId = httpRequest.getHeader("X-Device-Id");
        if (deviceId == null || deviceId.isEmpty()) throw new MalformedHeaderException("Missing X-Device-Id header.");
        return deviceId;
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

        SessionTokens sessionTokens = sessionService.initSession(persisted, deviceId);

        return ResponseEntity.status(HttpStatus.CREATED).body(sessionTokens);
    }

    @PostMapping("/login")
    ResponseEntity<Object> loginUser(@RequestBody @Valid LoginUserRequest loginUserRequest, HttpServletRequest httpRequest) {
        String deviceId = getDeviceId(httpRequest);

        User persisted = userRepository.findByEmail(loginUserRequest.email());
        if (persisted == null || !passwordEncoder.matches(loginUserRequest.password(), persisted.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        SessionTokens sessionTokens = sessionService.initSession(persisted, deviceId);

        return ResponseEntity.status(HttpStatus.OK).body(sessionTokens);
    }

    @PostMapping("/refresh")
    ResponseEntity<Object> refreshAuth(@RequestBody @Valid RefreshTokenRequest refreshTokenRequest, HttpServletRequest httpRequest) {
        String deviceId = getDeviceId(httpRequest);

        SessionTokens sessionTokens = sessionService.refreshSession(refreshTokenRequest.token(), deviceId);

        return ResponseEntity.status(HttpStatus.OK).body(sessionTokens);
    }

    @PostMapping("/logout")
    ResponseEntity<Object> logoutUser(@RequestBody @Valid RefreshTokenRequest refreshTokenRequest) {
        sessionService.revokeSession(refreshTokenRequest.token());
        return ResponseEntity.status(HttpStatus.OK).build();
    }
}
