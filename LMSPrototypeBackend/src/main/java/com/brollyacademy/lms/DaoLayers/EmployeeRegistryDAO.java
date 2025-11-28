package com.brollyacademy.lms.DaoLayers;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.brollyacademy.lms.Entities.EmployeeRegistry;

@Repository
public interface EmployeeRegistryDAO extends JpaRepository<EmployeeRegistry, Integer>{

	EmployeeRegistry findByEmpId(String empId);

	EmployeeRegistry findByEmail(String email);
	
}
