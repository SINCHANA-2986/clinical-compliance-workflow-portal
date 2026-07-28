package com.clinicalportal.config;

import com.clinicalportal.entity.Role;
import com.clinicalportal.entity.User;
import com.clinicalportal.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeUsers(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            createUserIfMissing(
                    userRepository,
                    passwordEncoder,
                    "staff01",
                    "staff01@clinicalportal.local",
                    "Staff@123",
                    Role.STAFF
            );

            createUserIfMissing(
                    userRepository,
                    passwordEncoder,
                    "admin01",
                    "admin01@clinicalportal.local",
                    "Admin@123",
                    Role.ADMIN
            );

            createUserIfMissing(
                    userRepository,
                    passwordEncoder,
                    "auditor01",
                    "auditor01@clinicalportal.local",
                    "Auditor@123",
                    Role.AUDITOR
            );
        };
    }

    private void createUserIfMissing(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            String username,
            String email,
            String password,
            Role role) {

        if (!userRepository.existsByUsername(username)) {

            User user = new User();

            user.setUsername(username);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setRole(role);

            userRepository.save(user);
        }
    }
}
