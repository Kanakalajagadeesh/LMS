package com.brollyacademy.lms.configs.filters;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.brollyacademy.lms.serviceLayers.DatabaseUserService;
import com.brollyacademy.lms.serviceLayers.JwtTokenService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter{
	
	@Autowired
	private JwtTokenService jwtService;
	
	@Autowired
	private DatabaseUserService userService;

	@Override
	protected void doFilterInternal(
				HttpServletRequest request, 
				HttpServletResponse response, 
				FilterChain filterChain
			)
			throws ServletException, IOException {
		
		String authHeader = request.getHeader("Authorization");
		
		try {
			String token = null;
			if(authHeader != null && authHeader.startsWith("Bearer ")) {
				token = authHeader.substring(7);
			}
			
			String username = "";
			if(token != null) {
				username = jwtService.extractUsername(token);
				
				if(username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
					UserDetails userDetails = userService.loadUserByUsername(username);
					System.out.println("User details "+userDetails);
					if(jwtService.isTokenValid(username, token)) {
						System.out.println("valid token");
						UsernamePasswordAuthenticationToken authToken = 
								new UsernamePasswordAuthenticationToken(username,null, userDetails.getAuthorities());
						authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
						
						System.out.println("auth token details "+authToken);
						SecurityContextHolder.getContext().setAuthentication(authToken);
					}
				}
			}
			
			filterChain.doFilter(request, response);
		}catch (io.jsonwebtoken.ExpiredJwtException e) {
	        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED); // 401
	        response.getWriter().write("{\"error\": \"JWT token has expired\"}");
	    } catch (Exception e) {
	        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
	        response.getWriter().write("{\"error\": \"Invalid JWT token\"}");
	    }
	}
	
}
