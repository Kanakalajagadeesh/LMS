package com.brollyacademy.lms.DaoLayers;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.brollyacademy.lms.Entities.Course;
import com.brollyacademy.lms.Entities.Enums.CourseStatus;

@Repository
public interface CourseDao extends JpaRepository<Course, Integer>{

	Course findByCourseName(String courseName);
	
	List<Course> findByCourseStatus(CourseStatus status);

}
