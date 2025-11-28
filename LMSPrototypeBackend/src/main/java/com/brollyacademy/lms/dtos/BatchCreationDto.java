package com.brollyacademy.lms.dtos;

import java.time.LocalDate;
import java.time.LocalTime;

import com.brollyacademy.lms.Entities.Enums.BatchStatus;

public class BatchCreationDto {

	private String batchName;
    private Long course; // <-- just the ID
    private LocalDate startingDate;
    private LocalDate endingDate;
    private LocalTime batchTime;
    private int durationInMonths;
    private BatchStatus status;
	public String getBatchName() {
		return batchName;
	}
	public void setBatchName(String batchName) {
		this.batchName = batchName;
	}
	public Long getCourse() {
		return course;
	}
	public void setCourse(Long course) {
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
	public BatchStatus getStatus() {
		return status;
	}
	public void setStatus(BatchStatus status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "BatchCreationDto [batchName=" + batchName + ", course=" + course + ", startingDate=" + startingDate
				+ ", endingDate=" + endingDate + ", batchTime=" + batchTime + ", durationInMonths=" + durationInMonths
				+ ", status=" + status + "]";
	}
    
    
    
    
}
