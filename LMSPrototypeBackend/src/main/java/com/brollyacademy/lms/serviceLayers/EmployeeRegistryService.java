package com.brollyacademy.lms.serviceLayers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.EmployeeRegistryDAO;
import com.brollyacademy.lms.Entities.EmployeeRegistry;

@Service
public class EmployeeRegistryService {
	@Autowired
	private EmployeeRegistryDAO employeeDao;

	public boolean isEmpIdExist(String empId) {
		EmployeeRegistry emp = employeeDao.findByEmpId(empId);
		return emp != null;
	}
}
