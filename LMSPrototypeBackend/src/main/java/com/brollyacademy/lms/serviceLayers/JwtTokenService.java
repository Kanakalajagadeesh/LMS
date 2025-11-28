package com.brollyacademy.lms.serviceLayers;

import java.time.Duration;
import java.util.Base64;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SecurityException;
import jakarta.annotation.PostConstruct;

@Component
public class JwtTokenService {
    
    // --- Public Constants for Claims ---
    public static final String ROLES_CLAIM = "roles";
    public static final String TOKEN_TYPE_CLAIM = "type";
    public static final String REFRESH_TOKEN_TYPE = "refresh";

    private SecretKey secretKey;

    @Value("${generatedSecretKey}")
    private String configuredSecretKey;

    @PostConstruct
    public void init() {
        try {
            byte[] decodedKey = Base64.getDecoder().decode(configuredSecretKey);
            this.secretKey = Keys.hmacShaKeyFor(decodedKey);
            // In a real application, replace with a proper Logger:
            // log.info("JWT Secret Key successfully loaded.");
        } catch (IllegalArgumentException e) {
            // Log error about key configuration
            throw new RuntimeException("Failed to decode JWT secret key. Please check configuration.", e);
        }
    }

    /** Expiry definitions (Updated to be correct and use Duration for clarity) */
    // Access token is short-lived (e.g., 15 minutes)
    private static final Duration ACCESS_TOKEN_DURATION = Duration.ofMinutes(15); 
    private final long ACCESS_TOKEN_EXPIRATION = ACCESS_TOKEN_DURATION.toMillis();
    
    // Refresh token is long-lived (e.g., 365 days)
    private static final Duration REFRESH_TOKEN_DURATION = Duration.ofDays(365);
    private final long REFRESH_TOKEN_EXPIRATION = REFRESH_TOKEN_DURATION.toMillis();

    // --------------------------------------------------------
    // 🔹 GENERATE ACCESS TOKEN
    // --------------------------------------------------------
    public String generateJwtToken(String email, Collection<? extends GrantedAuthority> authorities) {
        List<String> roles = authorities.stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        return Jwts.builder()
                .subject(email)
                .claim(ROLES_CLAIM, roles)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + ACCESS_TOKEN_EXPIRATION))
                .signWith(secretKey)
                .compact();
    }

    // --------------------------------------------------------
    // 🔹 GENERATE REFRESH TOKEN
    // --------------------------------------------------------
    public String generateRefreshToken(String email) {
        return Jwts.builder()
                .subject(email)
                .claim(TOKEN_TYPE_CLAIM, REFRESH_TOKEN_TYPE)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + REFRESH_TOKEN_EXPIRATION))
                .signWith(secretKey)
                .compact();
    }

    // --------------------------------------------------------
    // 🔹 VALIDATION HELPERS
    // --------------------------------------------------------
    /**
     * Checks if the token is valid (signature/format) and the expiration matches the user.
     * Note: This does NOT check if a REFRESH token is revoked. That must be done via DB lookup.
     */
    public boolean isTokenValid(String email, String token) {
        try {
            return email.equals(extractUsername(token)) && !isTokenExpired(token);
        } catch (SecurityException | MalformedJwtException e) {
            // Invalid signature or malformed token
            return false;
        } catch (ExpiredJwtException e) {
            // Token is expired, but we may want to handle this specifically elsewhere
            return false;
        } catch (Exception e) {
            return false;
        }
    }
    
    public boolean isTokenExpired(String token) {
        try {
            return extractClaims(token).getExpiration().before(new Date());
        } catch (ExpiredJwtException e) {
            return true;
        } catch (Exception e) {
            // Treat any other error (like malformed token) as expired/invalid
            return true;
        }
    }

    public boolean isRefreshToken(String token) {
        try {
            Claims claims = extractClaims(token);
            String type = claims.get(TOKEN_TYPE_CLAIM, String.class);
            return REFRESH_TOKEN_TYPE.equals(type);
        } catch (Exception e) {
            return false;
        }
    }

    // --------------------------------------------------------
    // 🔹 CLAIM EXTRACTION
    // --------------------------------------------------------
    public String extractUsername(String token) {
        return extractClaims(token).getSubject();
    }

    /**
     * Extracts roles from the token. This is primarily for Access Tokens.
     * Refresh tokens should NOT be relied upon for up-to-date roles.
     */
    @SuppressWarnings("unchecked")
    public List<String> extractUserRoles(String token) {
        Claims claims = extractClaims(token);
        return (List<String>) claims.get(ROLES_CLAIM);
    }

    private Claims extractClaims(String token) {
        try {
            return Jwts.parser()
                    .verifyWith(secretKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch (SecurityException | MalformedJwtException | UnsupportedJwtException | IllegalArgumentException e) {
            // Log this as a security issue: token is invalid/tampered
            throw new RuntimeException("Invalid JWT token format or signature.", e);
        }
    }
}
