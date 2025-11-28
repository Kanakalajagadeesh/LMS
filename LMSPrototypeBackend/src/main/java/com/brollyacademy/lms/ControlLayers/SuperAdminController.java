package com.brollyacademy.lms.ControlLayers;

import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.brollyacademy.lms.Entities.Batch;
import com.brollyacademy.lms.Entities.Course;
import com.brollyacademy.lms.Entities.EmployeeRegistry;
import com.brollyacademy.lms.Entities.Enums.CourseStatus;
import com.brollyacademy.lms.dtos.BatchCreationDto;
import com.brollyacademy.lms.serviceLayers.StudentService;
import com.brollyacademy.lms.serviceLayers.SuperAdminService;

@RestController
@RequestMapping("/api/super_admin")
public class SuperAdminController {
	
	private final static Logger LOG = LoggerFactory.getLogger("Super Admin Controller Class");
	
	@Autowired
	private StudentService studentService;
	
	@Autowired
	private SuperAdminService superAdminService;
	
	@GetMapping("/profile")
	public ResponseEntity<?> profile(){
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		System.out.println("Inside student controller "+email);
		return studentService.getProfileData(email);
	}
	
	@PostMapping("/add/employee/registry")
	public ResponseEntity<?> addAdmin(@RequestBody EmployeeRegistry registry){
		LOG.info("inside the add/admin method",registry);
		System.out.println(registry);
		return superAdminService.addAdmin(registry);
	}
	
	@GetMapping("/employees/registry")
	public ResponseEntity<?> getAllEmployeesInRegistry(){
		LOG.info("inside the get All Employees Method");
		return superAdminService.getAllEmployees();
	}
	
//	managing employee requests
	@GetMapping("/employees/requests")
	public ResponseEntity<?> getAllEmployeeRequests(){
		LOG.info("Inside the employee request fetching method");
		return superAdminService.getAllEmployeeRequests();
	}
	
	@PutMapping("/approve/{empId}")
	public ResponseEntity<?> approveEmployeeRequest(@PathVariable("empId") String empId){
		LOG.info("Inside the employee request approve : {}",empId);
		return superAdminService.approveEmployeeRequest(empId);
	}

//	admin access management
	@GetMapping("/employees")
	public ResponseEntity<?> getAllEmployees(){
		return superAdminService.getEmployeesData();
	}
	
	@PutMapping("/manageAdmin/{userId}")
	public ResponseEntity<?> manageAdmin(
			@PathVariable("userId") int userId, 
			@RequestBody Map<String, Boolean> requestBody){
		LOG.info("Requestbody : {}", requestBody.get("makeAdmin"));
		return superAdminService.manageAdmin(userId, requestBody.get("makeAdmin"));
	}
	
	@GetMapping("/trainers/all")
	public ResponseEntity<?> getAllTrainers(){
		LOG.info("Inside the get All Trainers method");
		return superAdminService.getAllTrainers();
	}
//	course management
	
	@PostMapping("/add/course")
	public ResponseEntity<?> createNewCourse(@RequestBody Course course){
		LOG.info("Course details that was from frontend : {}", course);
		return superAdminService.createNewCourse(course);
	}
	
	@GetMapping("/courses/all")
	public ResponseEntity<?> getAllCourses(){
		LOG.info("get all the courses");
		return superAdminService.getAllCourses();
	}
	
	@PutMapping("/course/update")
	public ResponseEntity<?> updateCourse(@RequestBody Course course){
		LOG.info("Inside update section : {}", course);
		return superAdminService.updateCourse(course);
	}
	
	@GetMapping("/courses/active")
	public ResponseEntity<?> getCoursesByStatus(){
		CourseStatus fetchStatus = CourseStatus.valueOf("ACTIVE".toUpperCase());
		LOG.info("Inside courses by status method : {}", fetchStatus);
		return superAdminService.getCoursesByStatus(fetchStatus);
	}
	
//	batch management
	@PostMapping("/batch/create")
	public ResponseEntity<?> createNewBatch(@RequestBody BatchCreationDto batch){
		LOG.info("Inside the create new batch : {}", batch);
		return superAdminService.createNewBatch(batch);
	}
	
	@GetMapping("/batch/all")
	public ResponseEntity<?> getAllBatches(){
		return superAdminService.getAllBatches();
	}
	
}
