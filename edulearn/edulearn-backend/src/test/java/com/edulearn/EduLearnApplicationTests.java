package com.edulearn;

import com.edulearn.security.JwtUtils;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;

class EduLearnApplicationTests {

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final JwtUtils jwtUtils = new JwtUtils(
            "test-only-jwt-secret-not-for-production",
            86400000L
    );

    @Test
    void testPasswordHashing() {
        String rawPassword = "SecurePassword@123";
        String hash = passwordEncoder.encode(rawPassword);

        assertNotNull(hash);
        assertNotEquals(rawPassword, hash);
        assertTrue(passwordEncoder.matches(rawPassword, hash));
        assertFalse(passwordEncoder.matches("WrongPassword", hash));
    }

    @Test
    void testJwtGenerationAndValidation() {
        String email = "test@edulearn.com";
        String role = "STUDENT";
        String userId = "usr-12345";

        String token = jwtUtils.generateToken(email, role, userId);

        assertNotNull(token);
        assertTrue(jwtUtils.validateToken(token));
        assertEquals(email, jwtUtils.getEmailFromToken(token));
        assertEquals(role, jwtUtils.getRoleFromToken(token));
        assertEquals(userId, jwtUtils.getUserIdFromToken(token));
    }

    @Test
    void testUserEntity() {
        User user = new User("Alice Smith", "alice@edulearn.com", "hashed_pass", Role.STUDENT);

        assertEquals("alice@edulearn.com", user.getEmail());
        assertEquals(Role.STUDENT, user.getRole());
        assertTrue(user.isActive());
        assertNotNull(user.getCreatedAt());
    }
}
