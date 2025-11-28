package com.brollyacademy.lms.serviceLayers;

import java.time.Duration;
import java.time.Instant;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.RefreshTokenDao;
import com.brollyacademy.lms.DaoLayers.UsersDAO; // 💡 Assuming this is the Users Repository
import com.brollyacademy.lms.Entities.RefreshToken;
import com.brollyacademy.lms.Entities.Users;

@Service
public class RefreshTokenService {
	
	//Logger
	private static final Logger LOG = LoggerFactory.getLogger(RefreshTokenService.class);
	
    // Assuming refresh tokens expire after 1 year (matching JwtTokenService)
    private static final Duration REFRESH_TOKEN_VALIDITY = Duration.ofDays(365);
    
    @Autowired
    private JwtTokenService jwtService;

    @Autowired
    private RefreshTokenDao refreshTokenDao; 
    
    @Autowired
    private UsersDAO userDao; // Dependency needed to find the User object

    /**
     * Creates a new RefreshToken entity, links it to the User, and saves it to the database.
     * @param email The email of the user.
     * @param refreshToken The raw JWT string of the refresh token.
     */
	public void createAndSaveToken(String email, String refreshToken) {
		
        Users userOpt = userDao.findByEmail(email);
        
        if (userOpt == null) {
            // Handle error: User must exist to create a token for them.
            // In a production environment, this should throw a custom exception.
        	LOG.info("Error: User not found for email: " + email + ". Cannot save refresh token.");
//            System.err.println("Error: User not found for email: " + email + ". Cannot save refresh token.");
            return;
        }

        RefreshToken token = new RefreshToken();
        token.setToken(refreshToken);
        token.setUser(userOpt);
        token.setExpiryDate(Instant.now().plus(REFRESH_TOKEN_VALIDITY));
        token.setRevoked(false);

        refreshTokenDao.save(token);
	}

    /**
     * Checks if the provided refresh token is valid, active (not revoked), not expired (DB-side),
     * and belongs to the specified user email.
     * @param email The user's email.
     * @param oldRefreshToken The token string to validate.
     * @return true if the token is valid, false otherwise.
     */
	public boolean isTokenValidAndActive(String email, String oldRefreshToken) {
		Optional<RefreshToken> tokenOpt = refreshTokenDao.findByToken(oldRefreshToken);
        
        if (tokenOpt.isEmpty()) {
            return false;
        }
        
        RefreshToken token = tokenOpt.get();

        // 1. Check if token is linked to the correct user
        boolean isUserMatch = token.getUser().getEmail().equals(email);

        // 2. Check if the token has been revoked
        boolean isNotRevoked = !token.isRevoked();

        // 3. Check if the token has expired (Instant.now() vs expiryDate)
        boolean isNotExpired = token.getExpiryDate().isAfter(Instant.now());
        
        // Return true only if all checks pass
		return isUserMatch && isNotRevoked && isNotExpired;
	}

    /**
     * Revokes a refresh token by finding it and setting its 'revoked' flag to true.
     * @param oldRefreshToken The token string to revoke.
     */
	public void revokeToken(String oldRefreshToken) {
		Optional<RefreshToken> tokenOpt = refreshTokenDao.findByToken(oldRefreshToken);
        
        if (tokenOpt.isPresent()) {
            RefreshToken token = tokenOpt.get();
            token.setRevoked(true);
            refreshTokenDao.save(token);
            System.out.println("Refresh token revoked successfully.");
        }
	}

	public void removeToken(String refreshToken) {
		
		try {
			Optional<RefreshToken> tokenOpt = refreshTokenDao.findByToken(refreshToken);
			
			if (tokenOpt.isPresent()) {
	            RefreshToken token = tokenOpt.get();
	            refreshTokenDao.delete(token);
	            System.out.println("Refresh token removed successfully."); 
	        }else {
	        	throw new Exception("Token not found in database");
	        }
		}catch(Exception e) {
			LOG.info("Unexpected Exception during logout : {}", e);
		}
		
		
		
	}

	public RefreshToken findRefreshTokenByUser(Users user) {
		return refreshTokenDao.findByUser(user);
	}
}
