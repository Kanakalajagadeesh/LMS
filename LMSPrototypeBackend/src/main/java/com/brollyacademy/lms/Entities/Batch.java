package com.brollyacademy.lms.Entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import com.brollyacademy.lms.Entities.Enums.BatchStatus;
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
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

@Entity
@Table(name = "batches")
public class Batch {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long batchId;
	@Column(nullable = false, unique = true)
	private String batchName;
	@ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
	@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
	private Course course;
	@Column(nullable = false)
	private LocalDate startingDate;
	@Column(nullable = false)
	private LocalDate endingDate;
//	@Column(nullable = false)
	private LocalTime batchTime;
	@Column(nullable = false)
	private int durationInMonths;
	private LocalDateTime createdOn;
	private LocalDateTime updatedOn;
	@Enumerated(EnumType.STRING)
	private BatchStatus status = BatchStatus.UPCOMING;
	@ManyToMany(fetch = FetchType.EAGER, cascade = {CascadeType.PERSIST, CascadeType.MERGE})
	@JoinTable(
	        name = "batch_trainers",
	        joinColumns = @JoinColumn(name = "batch_id"),
	        inverseJoinColumns = @JoinColumn(name = "emp_id")
	    )
	@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
	private List<Users> trainers;
	
	@ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
	@JoinTable(
	    name = "batch_students",
	    joinColumns = @JoinColumn(name = "batch_id"),
	    inverseJoinColumns = @JoinColumn(name = "user_id")
	)
	private List<Users> students;

	
	@PrePersist
	public void prePersist() {
		createdOn = LocalDateTime.now();
		updatedOn = LocalDateTime.now();
		if (status == null) status = BatchStatus.UPCOMING;
	}
	
	@PreUpdate
	public void preUpdate() {
		updatedOn = LocalDateTime.now();
	}

	public long getBatchId() {
		return batchId;
	}

	public void setBatchId(long batchId) {
		this.batchId = batchId;
	}

	public String getBatchName() {
		return batchName;
	}

	public void setBatchName(String batchName) {
		this.batchName = batchName;
	}

	public Course getCourse() {
		return course;
	}

	public void setCourse(Course course) {
		this.course = course;
	}

	public LocalDate getStartingDate() {
		return startingDate;
	}

	public void setStartingDate(LocalDate startingDate) {
		this.startingDate = startingDate;
	}

	public LocalDate getEndingDate() {
		return endingDate;
	}

	public void setEndingDate(LocalDate endingDate) {
		this.endingDate = endingDate;
	}

	public LocalTime getBatchTime() {
		return batchTime;
	}

	public void setBatchTime(LocalTime batchTime) {
		this.batchTime = batchTime;
	}

	public int getDurationInMonths() {
		return durationInMonths;
	}

	public void setDurationInMonths(int durationInMonths) {
		this.durationInMonths = durationInMonths;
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

	public BatchStatus getStatus() {
		return status;
	}

	public void setStatus(BatchStatus status) {
		this.status = status;
	}

	public List<Users> getTrainers() {
		return trainers;
	}

	public void setTrainers(List<Users> trainers) {
		this.trainers = trainers;
	}
	
	

	public List<Users> getStudents() {
		return students;
	}

	public void setStudents(List<Users> students) {
		this.students = students;
	}

	@Override
	public String toString() {
	    return "Batch [batchId=" + batchId +
	           ", batchName=" + batchName +
	           ", startingDate=" + startingDate +
	           ", endingDate=" + endingDate +
	           ", batchTime=" + batchTime +
	           ", durationInMonths=" + durationInMonths +
	           ", status=" + status + "]";
	}	
	
}
