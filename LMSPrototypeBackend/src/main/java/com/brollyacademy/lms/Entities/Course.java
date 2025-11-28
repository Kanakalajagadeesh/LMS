package com.brollyacademy.lms.Entities;

import java.time.LocalDateTime;
import java.util.List;

import com.brollyacademy.lms.Entities.Enums.CourseCategory;
import com.brollyacademy.lms.Entities.Enums.CourseStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

@Entity
@Table(name = "courses")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "batches"})
public class Course {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long courseId;
	@Column(nullable = false, unique = true)
	private String courseName;
	@Column(nullable = false, unique = true)
	private String courseCode;
	@Column(nullable = false)
	private String description;
	@Column(nullable = false)
	private int duration;
	@Column(nullable = false)
	private double price;
	@Column(nullable = false)
	private LocalDateTime createdOn;
	@Column(nullable = false)
	private LocalDateTime updatedOn;
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private CourseStatus courseStatus;
	@OneToMany(mappedBy = "course", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
	private List<Batch> batches;
	@Column(nullable = false)
	private CourseCategory category;
	
	@PrePersist
	public void prePersist() {
	    createdOn = LocalDateTime.now();
	    updatedOn = LocalDateTime.now();
	}
	
	@PreUpdate
	public void preUpdate() {
		updatedOn = LocalDateTime.now();
	}

	public long getCourseId() {
		return courseId;
	}

	public void setCourseId(long courseId) {
		this.courseId = courseId;
	}

	public String getCourseName() {
		return courseName;
	}

	public void setCourseName(String courseName) {
		this.courseName = courseName;
	}

	public String getCourseCode() {
		return courseCode;
	}

	public void setCourseCode(String courseCode) {
		this.courseCode = courseCode;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public int getDuration() {
		return duration;
	}

	public void setDuration(int duration) {
		this.duration = duration;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public LocalDateTime getCreatedOn() {
		return createdOn;
	}

	public void setCreatedOn(LocalDateTime createdOn) {
		this.createdOn = createdOn;
	}

	public LocalDateTime getUpdatedOn() {
		return updatedOn;
	}

	public void setUpdatedOn(LocalDateTime updatedOn) {
		this.updatedOn = updatedOn;
	}

	public CourseStatus getCourseStatus() {
		return courseStatus;
	}

	public void setCourseStatus(CourseStatus courseStatus) {
		this.courseStatus = courseStatus;
	}

	public List<Batch> getBatches() {
		return batches;
	}

	public void setBatches(List<Batch> batches) {
		this.batches = batches;
	}

	public CourseCategory getCategory() {
		return category;
	}

	public void setCategory(CourseCategory category) {
		this.category = category;
	}

	@Override
	public String toString() {
		return "Course [courseId=" + courseId + ", courseName=" + courseName + ", courseCode=" + courseCode
				+ ", description=" + description + ", duration=" + duration + ", price=" + price + ", createdOn="
				+ createdOn + ", updatedOn=" + updatedOn + ", courseStatus=" + courseStatus + ", category=" + category
				+ "]";
	}	
	
}
