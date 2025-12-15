package com.example.carshowroom.controller;

import com.example.carshowroom.model.User;
import com.example.carshowroom.repository.UserRepository;
import com.example.carshowroom.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username is already taken!");
        }

        // Email validation
        if (user.getEmail() == null || user.getEmail().isEmpty()) {
            return ResponseEntity.badRequest().body("Email is required!");
        }
        if (!user.getEmail().matches("^[A-Za-z0-9+_.-]+@(.+)$")) {
            return ResponseEntity.badRequest().body("Invalid email format!");
        }

        // Password validation
        if (user.getPassword() == null || user.getPassword().length() < 6) {
             return ResponseEntity.badRequest().body("Password must be at least 6 characters long!");
        }
        // Simple alphanumeric check
        if (!user.getPassword().matches(".*[A-Za-z].*") || !user.getPassword().matches(".*[0-9].*")) {
             return ResponseEntity.badRequest().body("Password must contain both letters and numbers!");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        // Default role if not provided
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Incorrect username or password");
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        final User dbUser = userRepository.findByUsername(user.getUsername()).get();
        final String jwt = jwtUtil.generateToken(userDetails.getUsername(), dbUser.getRole());

        Map<String, String> response = new HashMap<>();
        response.put("token", jwt);
        response.put("role", dbUser.getRole());
        response.put("username", dbUser.getUsername());
        response.put("userId", String.valueOf(dbUser.getId()));

        return ResponseEntity.ok(response);
    }
}
