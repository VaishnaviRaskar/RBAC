package com.example.rbac_auth.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ProtectedController {

    @GetMapping("/user/profile")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public Map<String, String> userProfile(Authentication authentication) {
        return Map.of(
                "email", authentication.getName(),
                "message", "User access granted"
        );
    }

    @GetMapping("/admin/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> adminDashboard(Authentication authentication) {
        return Map.of(
                "email", authentication.getName(),
                "message", "Admin access granted"
        );
    }
}
