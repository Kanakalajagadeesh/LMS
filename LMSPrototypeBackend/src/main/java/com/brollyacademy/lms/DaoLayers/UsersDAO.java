package com.brollyacademy.lms.DaoLayers;

import java.util.List;

import org.antlr.v4.runtime.atn.SemanticContext.AND;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.Entities.Enums.Role;

@Repository
public interface UsersDAO extends JpaRepository<Users, Integer>{

	// Note: Spring Data JPA typically returns Optional<Users> for findBy methods. 
    // Assuming 'findByEmail' is configured to return null if not found.
    Users findByEmail(String username); 
	
    /**
     * Finds the count of employees (Users with TRAINER or ADMIN role).
     * FINAL FIX: Use the specific Enum values in the IN clause, ensuring Hibernate 
     * compares the Enum object (r) to other Enum objects, not string literals.
     */
    @Query("SELECT COUNT(DISTINCT u.userId) FROM Users u JOIN u.role r WHERE r IN (com.brollyacademy.lms.Entities.Enums.Role.TRAINER, com.brollyacademy.lms.Entities.Enums.Role.ADMIN)")
    int findCountOfEmp();


	boolean existsByEmail(String email);

	@Query("SELECT DISTINCT u FROM Users u JOIN u.role r WHERE u.isApproved = false AND u.empId IS NOT NULL AND r NOT IN (com.brollyacademy.lms.Entities.Enums.Role.ADMIN, com.brollyacademy.lms.Entities.Enums.Role.SUPER_ADMIN)")
	List<Users> findAllEmployeesRequests();

	Users findByEmpId(String empId);

	@Query("FROM Users u WHERE u.empId IS NOT NULL AND u.isApproved = true")
	List<Users> findAllEmployees();
	
	@Query("SELECT DISTINCT u FROM Users u JOIN u.role r "
			+ "WHERE u.isApproved = true "
			+ "AND u.empId IS NOT NULL "
			+ "AND r = :trainer")
	List<Users> findByRole(Role trainer);

}
