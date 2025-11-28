package com.brollyacademy.lms.dtos;

import java.util.Date;
import java.util.List;

import com.brollyacademy.lms.Entities.Enums.Role;



public class ProfileDataWrapper {
    private Long userId;
    private String firstName;
    private String middleName;
    private String lastName;
    private List<Role> role;
    private String email;
    private long phone;
    private String empId; 
    private boolean emailVerified = false;
    private Date createdAt;
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}
	public String getFirstName() {
		return firstName;
	}
	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}
	public String getMiddleName() {
		return middleName;
	}
	public void setMiddleName(String middleName) {
		this.middleName = middleName;
	}
	public String getLastName() {
		return lastName;
	}
	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	public List<Role> getRole() {
		return role;
	}
	public void setRole(List<Role> list) {
		this.role = list;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public long getPhone() {
		return phone;
	}
	public void setPhone(long phone) {
		this.phone = phone;
	}
	public String getEmpId() {
		return empId;
	}
	public void setEmpId(String empId) {
		this.empId = empId;
	}
	public boolean getIsEmailVerified() {
		return emailVerified;
	}
	public void setEmailVerified(boolean emailVerified) {
		this.emailVerified = emailVerified;
	}
	public Date getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(Date createdAt) {
		this.createdAt = createdAt;
	}
	@Override
	public String toString() {
		return "ProfileDataWrapper [userId=" + userId + ", firstName=" + firstName + ", middleName=" + middleName
				+ ", lastName=" + lastName + ", role=" + role + ", email=" + email + ", phone=" + phone + ", empId="
				+ empId + ", emailVerified=" + emailVerified + ", createdAt=" + createdAt + "]";
	}
    
    

}
