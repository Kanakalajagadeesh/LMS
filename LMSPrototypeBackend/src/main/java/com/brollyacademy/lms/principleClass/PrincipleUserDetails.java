package com.brollyacademy.lms.principleClass;

import java.util.Collection;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.Entities.Enums.Role;

public class PrincipleUserDetails implements UserDetails {

    private final Users user;
    
    private final static Logger LOG = LoggerFactory.getLogger(PrincipleUserDetails.class);

    public PrincipleUserDetails(Users user) {
        this.user = user;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
    	List<Role> roles = user.getRole();
    	LOG.info("Roles : {}", roles);
        if (roles == null || roles.isEmpty()) {
            return Collections.emptyList();
        }

        return roles.stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" + role.name()))
                .collect(Collectors.toList());
    }

    @Override
    public String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
        return user.getEmail();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true; // Customize if you add expiration logic
    }

    @Override
    public boolean isAccountNonLocked() {
        return true; // Customize if you add lock logic
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true; // Customize if you want password expiry
    }

    @Override
    public boolean isEnabled() {
    	return true; //temp enabling to check the login
    	//        return user.isEmailVerified(); // Enable only if email is verified
    }

    public Users getUser() {
        return user;
    }
}
