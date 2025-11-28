package com.brollyacademy.lms.configs;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.brollyacademy.lms.serviceLayers.DatabaseUserService;

@Configuration
public class SprintBeansConfiguration {

    @Autowired
    private DatabaseUserService userDetailsService;

    // ✅ Bean for password encoding
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    // ✅ Bean for Authentication Provider (connects Spring Security with your DB service)
    @Bean
    public AuthenticationProvider authenticationProvider() {
        // ✅ Modern way: provide UserDetailsService in constructor
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder()); // safe and not deprecated
        return provider;
    }

    // ✅ Bean for Authentication Manager (used in authentication filters)
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
