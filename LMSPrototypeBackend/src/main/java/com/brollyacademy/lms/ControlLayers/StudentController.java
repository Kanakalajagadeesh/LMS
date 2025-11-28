package com.brollyacademy.lms.ControlLayers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.dtos.ProfileDataWrapper;
import com.brollyacademy.lms.serviceLayers.StudentService;

@RestController
@RequestMapping("/api/student")
public class StudentController {
	
	@Autowired
	private StudentService studentService;
	
	@GetMapping("/profile")
	public ResponseEntity<?> profile(){
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		System.out.println("Inside student controller "+email);
		return studentService.getProfileData(email);
	}
	
	@PutMapping("/profile/update")
	public ResponseEntity<?> updateProfile(@RequestBody ProfileDataWrapper user){
		return studentService.updateProfileData(user);
	}
}
