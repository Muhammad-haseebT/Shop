package com.example.shop.config;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.Claims;

import io.jsonwebtoken.security.Keys;

import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtUtil {


    private final SecretKey key = Keys.hmacShaKeyFor("this_is_a_very_long_secret_key_for_hs256_algorithm".getBytes());

    // Token generate karna
    public String generateToken(String username, String role) {
        return Jwts.builder()
                .subject(username)
                .claim("role", role)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 86400000)) // 1 day
                .signWith(key)
                .compact();
    }


    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(key)   // naya style (0.12.x)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }



    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }

//    // Role extract karna
//    public String extractRole(String token) {
//        return extractAllClaims(token).get("role", String.class);
//    }


    public boolean validateToken(String token, String username) {
        return extractUsername(token).equals(username) && !isTokenExpired(token);
    }


    private boolean isTokenExpired(String token) {
        return extractAllClaims(token).getExpiration().before(new Date());
    }
}
