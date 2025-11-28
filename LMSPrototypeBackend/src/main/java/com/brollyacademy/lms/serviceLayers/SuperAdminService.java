package com.brollyacademy.lms.serviceLayers;

import java.util.Date;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.BatchDao;
import com.brollyacademy.lms.DaoLayers.CourseDao;
import com.brollyacademy.lms.DaoLayers.EmployeeRegistryDAO;
import com.brollyacademy.lms.DaoLayers.UsersDAO;
import com.brollyacademy.lms.Entities.Batch;
import com.brollyacademy.lms.Entities.Course;
import com.brollyacademy.lms.Entities.EmployeeRegistry;
import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.Entities.Enums.CourseStatus;
import com.brollyacademy.lms.Entities.Enums.Role;
import com.brollyacademy.lms.dtos.BatchCreationDto;
import com.brollyacademy.lms.dtos.ResponseDto;

@Service
public class SuperAdminService {
	
	private final static Logger LOG = LoggerFactory.getLogger(SuperAdminService.class);
	
	@Autowired
	private EmployeeRegistryDAO employeeRegistryDao;
	
	@Autowired
	private UsersDAO userDao;
	
	@Autowired
	private CourseDao courseDao;
	
	@Autowired
	private BatchDao batchDao;
	
	public ResponseEntity<?> addAdmin(EmployeeRegistry registry) {
		try {
			Date createdTime = new Date(System.currentTimeMillis());
			
			EmployeeRegistry dbRecord = employeeRegistryDao.findByEmail(registry.getEmail());
			
			if(dbRecord != null) {
				throw new Exception("Emp record already exists");
			}
			
			registry.setCreatedAt(createdTime);
			
			return ResponseEntity.ok(
					new ResponseDto(
							true, 
							"Added record to Employee Registry", 
							employeeRegistryDao.save(registry)
						)
					);
		}catch(Exception e) {
			return ResponseEntity.ok(
					new ResponseDto(
							true, 
							"Added record to Employee Registry", 
							e.getStackTrace()
					)
				);
		}
	}

	public ResponseEntity<?> getAllEmployees() {
		List<EmployeeRegistry> employees = employeeRegistryDao.findAll();
		LOG.info("Inside Get All emp method : {}", employees);
		if(employees != null) {
			return ResponseEntity.ok(new ResponseDto(true, "Found Records", employees));
		}
		return ResponseEntity.ok(new ResponseDto(true, "No Records Found", null));
	}

	public ResponseEntity<?> getAllEmployeeRequests() {
		List<Users> employeeList = userDao.findAllEmployeesRequests();
		LOG.info("Inside Get All emp method : {}", employeeList);
		if(employeeList == null) {
			return ResponseEntity.ok(new ResponseDto(true, "Requests fetching failed", null));
		}
		return ResponseEntity.ok(new ResponseDto(true, "Requests Fetched", employeeList));
	}

	public ResponseEntity<?> approveEmployeeRequest(String empId) {
		try {
			Users user = userDao.findByEmpId(empId);
			LOG.info("user details fetched from database : {}", user);
			if(user == null)
				throw new UsernameNotFoundException("No user found with empId : "+empId);
			user.setApproved(true);
			LOG.info("user details updated in database : {}", user);
			userDao.save(user);
			return ResponseEntity.ok(new ResponseDto(true, "Approved Request", null));
		}catch(Exception error) {
			LOG.error("Error Occured : {}",error.getStackTrace());
			return ResponseEntity.internalServerError().body(new ResponseDto(true, "Approved Request", null));
		}
	}

	public ResponseEntity<?> getEmployeesData() {
		List<Users> userList = userDao.findAllEmployees();
		LOG.info("Inside Get All emp method : {}", userList);
		if(userList == null) {
			return ResponseEntity.ok(new ResponseDto(true, "Requests fetching failed", null));
		}
		return ResponseEntity.ok(new ResponseDto(true, "Requests Fetched", userList));
	}

	public ResponseEntity<?> manageAdmin(int userId, boolean makeAdmin) {
		try {
			Users user = userDao.findById(userId).get();
			
			if(makeAdmin) {
				user.getRole().add(Role.ADMIN);
			}else {
				user.getRole().remove(Role.ADMIN);
			}
			Users updatedUser = userDao.save(user);
			LOG.info("User data updated : {}", updatedUser);
			
			return ResponseEntity.ok(new ResponseDto(true, "updated user role", updatedUser));
		}catch(Exception error) {
			LOG.error("Unexpected error : {}", error.getMessage());
			return ResponseEntity.badRequest()
					.body(new ResponseDto(false, "un expected error occured", null));
		}
	}

	public ResponseEntity<?> createNewCourse(Course course) {
		LOG.info("created new Course : {}", course);
		try {
			Course existedCourse = courseDao.findByCourseName(course.getCourseName()); 
			if(existedCourse != null) {
				throw new Exception("Course Already Exist");
			}else {
				course = courseDao.save(course);
				return ResponseEntity.ok(new ResponseDto(true, "Saved Successfully", course));
			}
		}catch(Exception error) {
			return ResponseEntity.internalServerError().body(new ResponseDto(true, "Not able to Saved course", null));
		}
	}

	public ResponseEntity<?> getAllCourses() {
		List<Course> courses = courseDao.findAll();
		try {
			if(courses == null || courses.size() == 0) {
				throw new Exception("No Courses found");
			}
			LOG.info("Inside the get all courses method : {}", courses);
			return ResponseEntity.ok(new ResponseDto(true, "Found courses", courses));
		}catch(Exception error) {
			return ResponseEntity.ok(new ResponseDto(true, "Found No courses", null));
		}
		
	}

	public ResponseEntity<?> updateCourse(Course course) {
		Course updatedCourse = courseDao.save(course);
		return ResponseEntity.ok(new ResponseDto(true, "Updated successfully", updatedCourse));
	}

	public ResponseEntity<?> getCoursesByStatus(CourseStatus status) {
		LOG.info("Inside get active courses : ");
		List<Course> courses = courseDao.findByCourseStatus(status);
		LOG.info("Inside get active courses : {}", courses);
		return ResponseEntity.ok(new ResponseDto(true, "found active courses", courses));
	}

	public ResponseEntity<?> createNewBatch(BatchCreationDto batchRequest) {
		LOG.info("Inside create new Batch");
		
		Batch batch = new Batch();
	    batch.setBatchName(batchRequest.getBatchName());
	    batch.setStartingDate(batchRequest.getStartingDate());
	    batch.setEndingDate(batchRequest.getEndingDate());
	    batch.setBatchTime(batchRequest.getBatchTime());
	    batch.setDurationInMonths(batchRequest.getDurationInMonths());
	    batch.setStatus(batchRequest.getStatus());
	    
	    long courseId = batchRequest.getCourse();

	    Course course = courseDao.findById((int)courseId)
	        .orElseThrow(() -> new RuntimeException("Course not found"));
	    batch.setCourse(course);

	    batch = batchDao.save(batch);
	    
	    return ResponseEntity.ok(new ResponseDto(true, "Saved Data", batch));
	}

	public ResponseEntity<?> getAllBatches() {
		List<Batch> batches = batchDao.findAll();
		return ResponseEntity.ok(new ResponseDto(true, "Fetched all batches", batches));
	}

	public ResponseEntity<?> getAllTrainers() {
		List<Users> trainers = userDao.findByRole(Role.TRAINER);
		return ResponseEntity.ok(new ResponseDto(true, "Trainers Data", trainers));
	}

}
