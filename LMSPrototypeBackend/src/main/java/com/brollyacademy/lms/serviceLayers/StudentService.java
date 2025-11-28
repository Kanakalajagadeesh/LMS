package com.brollyacademy.lms.serviceLayers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.UsersDAO;
import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.dtos.ProfileDataWrapper;
import com.brollyacademy.lms.dtos.ResponseDto;

@Service
public class StudentService {

	@Autowired
	private JwtTokenService jwtService;
	
	@Autowired
	private UsersDAO userDao;
	
	public ResponseEntity<?> getProfileData(String email) {
		
		Users user = userDao.findByEmail(email);
		
		ProfileDataWrapper responseWrapper = new ProfileDataWrapper();
		responseWrapper.setFirstName(user.getFirstName());
		responseWrapper.setMiddleName(user.getMiddleName());
		responseWrapper.setLastName(user.getLastName());
		responseWrapper.setEmail(user.getEmail());
		responseWrapper.setPhone(user.getPhone());
		responseWrapper.setRole(user.getRole());
		responseWrapper.setCreatedAt(user.getCreatedAt());
		responseWrapper.setEmailVerified(user.getIsEmailVerified());
		responseWrapper.setUserId(user.getUserId());

		
		return ResponseEntity.ok(new ResponseDto(true, "Details found", responseWrapper));
	}

	public ResponseEntity<?> updateProfileData(ProfileDataWrapper user) {
		Users updateUser = userDao.findByEmail(user.getEmail());
		
		updateUser.setFirstName(user.getFirstName());
		updateUser.setLastName(user.getLastName());
		updateUser.setMiddleName(user.getMiddleName());
		updateUser.setEmail(user.getEmail());
		updateUser.setPhone(user.getPhone());
		updateUser.setEmailVerified(user.getIsEmailVerified());
		updateUser = userDao.save(updateUser);
		System.out.println(updateUser);
		return ResponseEntity.ok(new ResponseDto(true, "updated data", updateUser));
	}

}
