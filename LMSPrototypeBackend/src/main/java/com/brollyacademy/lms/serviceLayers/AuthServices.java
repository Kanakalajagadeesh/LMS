package com.brollyacademy.lms.serviceLayers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.UsersDAO;
import com.brollyacademy.lms.Entities.RefreshToken;
import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.dtos.ResponseDto;
import com.brollyacademy.lms.dtos.UsersDto;

@Service
public class AuthServices {

    private static final Logger LOG = org.slf4j.LoggerFactory.getLogger(AuthServices.class);

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UsersDAO userDao;

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JwtTokenService jwtService;

    @Autowired
    private RefreshTokenService refreshTokenService;

    // 🧠 Helper — to create refresh token cookie
//    private HttpHeaders createRefreshTokenCookie(String refreshToken) {
//        ResponseCookie cookie = ResponseCookie.from("refreshToken", refreshToken)
//                .httpOnly(true)
//                .secure(false) // use true in production with HTTPS
//                .path("/")
//                .maxAge(60L * 60 * 24 * 365) // 1 year
//                .sameSite("None")
//                .secure(false)
//                .build();
//
//        HttpHeaders headers = new HttpHeaders();
//        headers.add(HttpHeaders.SET_COOKIE, cookie.toString());
//        return headers;
//    }

    // 🟢 Register new user
    public ResponseEntity<?> registerUser(Users user) {
        try {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
            Users savedUser = userDao.save(user);
            LOG.info("User saved successfully: {}", savedUser);
            return ResponseEntity.ok(new ResponseDto(true, "User registered successfully", savedUser));
        } catch (Exception e) {
            LOG.error("Error saving user: ", e);
            return ResponseEntity.internalServerError()
                    .body(new ResponseDto(false, "Unable to register user", null));
        }
    }

    // 🟠 Login user and generate JWT tokens
    public ResponseEntity<?> loginUser(UsersDto userDto) {
        try {
            // 1️⃣ Authenticate credentials
            Authentication authentication = authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(userDto.getEmail(), userDto.getPassword())
            );

            UserDetails userDetails = (UserDetails) authentication.getPrincipal();

            // 2️⃣ Generate JWT & Refresh token
            String accessToken = jwtService.generateJwtToken(userDetails.getUsername(), userDetails.getAuthorities());
            
            String refreshToken = null;
            
            Users user = userDao.findByEmail(userDetails.getUsername());
            
            if(user.getIsApproved()) {
            	LOG.info("User Approved to Login");
            	RefreshToken refreshTokenOpt = refreshTokenService.findRefreshTokenByUser(user);
                
                LOG.info("refreshToken Found : {}", refreshTokenOpt);

                // 3️⃣ Optionally save refresh token in DB
                if(refreshTokenOpt == null) {
                	refreshToken = jwtService.generateRefreshToken(userDetails.getUsername());
                	refreshTokenService.createAndSaveToken(userDetails.getUsername(), refreshToken);
                }else {
                	refreshToken = refreshTokenOpt.getToken();
                }
                // 4️⃣ Prepare response
                Map<String, Object> response = new HashMap<>();
                response.put("token", accessToken);
                response.put("refreshToken", refreshToken);
                response.put("email", userDetails.getUsername());
                response.put("roles", userDetails.getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        .collect(Collectors.toList()));
                
                LOG.info("Response Mapper : {}",response);
                
                // 5️⃣ Add refresh token as HttpOnly cookie
//                HttpHeaders cookieHeaders = createRefreshTokenCookie(refreshToken);

//                return ResponseEntity.ok()
//                        .headers(cookieHeaders)
//                        .body(new ResponseDto(true, "Login successful", response));
                
                return ResponseEntity.ok()
                        .body(new ResponseDto
                        		(true, 
                        		"Login successful", 
                        		new ResponseDto(true, "login success", response)));
            }else {
            	LOG.error("User not approved to login");
            	 return ResponseEntity.badRequest()
                         .body(new ResponseDto
                         		(true, 
                         		"Login successful", 
                         		new ResponseDto(true, "login not success, Please contact admin", null)));
            }
            
            

        } catch (BadCredentialsException e) {
            LOG.warn("Invalid credentials for email: {}", userDto.getEmail());
            return ResponseEntity.status(401)
                    .body(new ResponseDto(false, "Invalid email or password", null));
        } catch (Exception e) {
            LOG.error("Login failed for {}: {}", userDto.getEmail(), e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(new ResponseDto(false, "Login failed due to server error", null));
        }
    }

	public ResponseEntity<?> generateNewToken(String refreshToken) {
		LOG.info("inside the generate new token");
    try {
        Map<String, Object> response = new HashMap<>();

        if (refreshToken == null || refreshToken.isEmpty()) {
            return ResponseEntity.status(401)
                    .body(new ResponseDto(false, "Refresh token missing", null));
        }

        String email = jwtService.extractUsername(refreshToken);

        Users user = userDao.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(404)
                    .body(new ResponseDto(false, "User not found", null));
        }

        // Validate token correctly
        if (!jwtService.isTokenValid(user.getEmail(), refreshToken)) {
            LOG.warn("Invalid refresh token for user: {}", email);
            return ResponseEntity.status(403)
                    .body(new ResponseDto(false, "Invalid or expired refresh token", null));
        }

        List<SimpleGrantedAuthority> authorities = user.getRole().stream()
                .map(role -> new SimpleGrantedAuthority(role.name()))
                .collect(Collectors.toList());

        String newJwtToken = jwtService.generateJwtToken(email, authorities);
        LOG.info("✅ Generated new token successfully for {}", email);

        response.put("token", newJwtToken);
        return ResponseEntity.ok(new ResponseDto(true, "New token issued", response));

    } catch (Exception e) {
        LOG.error("Error refreshing token: ", e);
        return ResponseEntity.internalServerError()
                .body(new ResponseDto(false, "Token refresh failed", null));
    }
}


	public ResponseEntity<?> logoutUser(String refreshToken) {
		// TODO Auto-generated method stub
		try {
			refreshTokenService.removeToken(refreshToken);
			return ResponseEntity.ok(new ResponseDto(true, "Logout success", null));
		}catch(Exception e) {
			LOG.error("Some error occured during logout");
			return ResponseEntity.badRequest().body(new ResponseDto(true, "Logout success", null));
		}
	}
}
