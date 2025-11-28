package com.brollyacademy.lms.ControlLayers;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.dtos.ResponseDto;
import com.brollyacademy.lms.dtos.UsersDto;
import com.brollyacademy.lms.serviceLayers.AuthServices;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	
	private static final Logger LOG = LoggerFactory.getLogger(AuthController.class);
	
	@Autowired
	private AuthServices authService;
	
	@PostMapping("/register")
	public ResponseEntity<?> registerUser(@RequestBody Users user) {
		LOG.info("user Registration process started");
		return authService.registerUser(user);
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> loginUser(@RequestBody UsersDto userDto){
		// Removed HttpServletResponse because AuthServices now returns HttpHeaders
		// containing the ResponseCookie, simplifying the controller.
		LOG.info("User Tried to login");
		return authService.loginUser(userDto); 
	}
	
//	@PostMapping("/refresh")
//	public ResponseEntity<?> refreshToken(@CookieValue(name = "refreshToken", required = false)
//	String refreshToken, HttpServletRequest request){
//		System.out.println("Request cookie : "+request.getCookies());
//		if (refreshToken == null) {
//	        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("No refresh token found");
//	    }
//		System.out.println("Refresh Token "+refreshToken); // Placeholder log
//		LOG.info("Refresh Token Recieved : {}", refreshToken);
//		return authService.generateNewToken(refreshToken);
//	}
	
	@PostMapping("/refresh")
	public ResponseEntity<?> refreshToken(@RequestHeader("Authorization") String authHeader){
		
		String refreshToken = null;
		
//		extracting refresh token from header : Authorization
		if(authHeader != null &&authHeader.startsWith("Bearer ")) {
			refreshToken = authHeader.substring(7);
		}
		LOG.info("Refresh Token Recieved : {}", refreshToken);
		return authService.generateNewToken(refreshToken);
	}
	
	
    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(@RequestHeader("Authorization") String authHeader) {
    	LOG.info("Auth header : {}", authHeader);
    	String refreshToken = null;
    	if(authHeader != null && authHeader.startsWith("Bearer ")) {
    		refreshToken = authHeader.substring(7);
        	LOG.info("Logout process started");
            return authService.logoutUser(refreshToken);
    	}else {
    		return ResponseEntity.status(401).body(new ResponseDto(false, "not token available", null));
    	}
    }
}