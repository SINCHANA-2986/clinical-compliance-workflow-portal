package com.clinicalportal.config;

import com.clinicalportal.security.CustomUserDetailsService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;


@Configuration
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;


    public SecurityConfig(
            CustomUserDetailsService userDetailsService) {

        this.userDetailsService = userDetailsService;
    }


    /*
     * Password encoder used for portal users.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }


    /*
     * Authentication provider using users stored
     * in the application database.
     */
    @Bean
    public AuthenticationProvider authenticationProvider(
            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(
                        userDetailsService
                );

        provider.setPasswordEncoder(
                passwordEncoder
        );

        return provider;
    }


    /*
     * CORS configuration for the Angular
     * development frontend.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();


        // Angular development server
        configuration.setAllowedOrigins(
                List.of(
                        "http://localhost:4200"
                )
        );


        configuration.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "OPTIONS"
                )
        );


        configuration.setAllowedHeaders(
                List.of("*")
        );


        configuration.setAllowCredentials(
                true
        );


        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();


        source.registerCorsConfiguration(
                "/api/**",
                configuration
        );


        return source;
    }


    /*
     * Application security rules.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            AuthenticationProvider authenticationProvider)
            throws Exception {


        http

                /*
                 * Allow Angular localhost:4200
                 * to access the REST API.
                 */
                .cors(cors -> {})


                /*
                 * REST API uses HTTP Basic authentication.
                 */
                .csrf(csrf -> csrf.disable())


                .authenticationProvider(
                        authenticationProvider
                )


                .authorizeHttpRequests(auth -> auth


                        /*
                         * ADMIN ONLY
                         *
                         * Approve or reject documents.
                         */
                        .requestMatchers(
                                "/api/documents/*/approve",
                                "/api/documents/*/reject"
                        )
                        .hasRole("ADMIN")


                        /*
                         * STAFF OR ADMIN
                         *
                         * Submit DRAFT documents
                         * for compliance review.
                         */
                        .requestMatchers(
                                "/api/documents/*/submit"
                        )
                        .hasAnyRole(
                                "STAFF",
                                "ADMIN"
                        )


                        /*
                         * ADMIN OR AUDITOR
                         *
                         * View audit history for
                         * an individual document.
                         *
                         * Example:
                         * GET /api/documents/4/audit
                         */
                        .requestMatchers(
                                "/api/documents/*/audit"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "AUDITOR"
                        )


                        /*
                         * ADMIN OR AUDITOR
                         *
                         * View the system-wide
                         * Audit Trail.
                         *
                         * Examples:
                         *
                         * GET /api/audit
                         * GET /api/audit/...
                         */
                        .requestMatchers(
                                "/api/audit",
                                "/api/audit/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "AUDITOR"
                        )


                        /*
                         * STAFF OR ADMIN
                         *
                         * Create new documents.
                         */
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/documents"
                        )
                        .hasAnyRole(
                                "STAFF",
                                "ADMIN"
                        )


                        /*
                         * ALL AUTHENTICATED USERS
                         *
                         * Read document information.
                         *
                         * More specific workflow/audit
                         * rules above are evaluated first.
                         */
                        .requestMatchers(
                                "/api/documents/**"
                        )
                        .authenticated()


                        /*
                         * ADMIN OR AUDITOR
                         *
                         * Access compliance reports.
                         */
                        .requestMatchers(
                                "/api/reports/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "AUDITOR"
                        )


                        /*
                         * ADMIN / STAFF / AUDITOR
                         *
                         * Retrieve the currently
                         * authenticated portal user.
                         */
                        .requestMatchers(
                                "/api/auth/me"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "STAFF",
                                "AUDITOR"
                        )


                        /*
                         * Any remaining API request
                         * requires authentication.
                         */
                        .anyRequest()
                        .authenticated()
                )


                /*
                 * HTTP Basic authentication.
                 */
                .httpBasic(basic -> {});


        return http.build();
    }
}