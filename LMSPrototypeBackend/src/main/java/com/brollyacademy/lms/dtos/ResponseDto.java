package com.brollyacademy.lms.dtos;


public class ResponseDto<T> {
	private boolean success;
	private String message;
	private T body;
	
	
	
	public ResponseDto(boolean success, String message, T body) {
		super();
		this.success = success;
		this.message = message;
		this.body = body;
	}
	public boolean isSuccess() {
		return success;
	}
	public void setSuccess(boolean success) {
		this.success = success;
	}
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public T getBody() {
		return body;
	}
	public void setBody(T body) {
		this.body = body;
	}
	@Override
	public String toString() {
		return "ResponseDto [success=" + success + ", message=" + message + "]";
	}
	
}
