package com.brollyacademy.lms.Entities;

import jakarta.persistence.*;
import java.util.Date;

@Entity
@Table(name = "employee_registry")
public class EmployeeRegistry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id; // Internal DB ID (Primary Key)

    @Column(unique = true, nullable = false, length = 20)
    private String empId; // e.g. "EMP001"

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(unique = true, length = 100)
    private String email; // (optional, can match corporate email)

    @Column(nullable = false)
    private boolean isActive = true;

    @Column(nullable = false)
    private boolean isAdmin = false;

    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt = new Date();

    // --- Constructors ---
    public EmployeeRegistry() {}

    public EmployeeRegistry(String empId, String fullName, String email, boolean isAdmin) {
        this.empId = empId;
        this.fullName = fullName;
        this.email = email;
        this.isAdmin = isAdmin;
        this.isActive = true;
        this.createdAt = new Date();
    }

    // --- Getters and Setters ---
    public int getId() {
        return id;
    }

    public String getEmpId() {
        return empId;
    }

    public void setEmpId(String empId) {
        this.empId = empId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public boolean isAdmin() {
        return isAdmin;
    }

    public void setAdmin(boolean admin) {
        isAdmin = admin;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    // --- Utility ---
    @Override
    public String toString() {
        return "EmployeeRegistry{" +
                "id=" + id +
                ", empId='" + empId + '\'' +
                ", fullName='" + fullName + '\'' +
                ", email='" + email + '\'' +
                ", isActive=" + isActive +
                ", isAdmin=" + isAdmin +
                ", createdAt=" + createdAt +
                '}';
    }
}
