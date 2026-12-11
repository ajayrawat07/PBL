package com.edulearn.enrollment;

import com.edulearn.course.CourseResponse;

import java.time.Instant;

public class EnrollmentResponse {
    private String id;
    private String studentId;
    private String courseId;
    private String status;
    private Instant enrolledAt;
    private CourseResponse course;
    private double progressPercentage;

    public EnrollmentResponse() {}

    public EnrollmentResponse(Enrollment enrollment, CourseResponse course, double progressPercentage) {
        this.id = enrollment.getId();
        this.studentId = enrollment.getStudentId();
        this.courseId = enrollment.getCourseId();
        this.status = enrollment.getStatus();
        this.enrolledAt = enrollment.getEnrolledAt();
        this.course = course;
        this.progressPercentage = progressPercentage;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getEnrolledAt() {
        return enrolledAt;
    }

    public void setEnrolledAt(Instant enrolledAt) {
        this.enrolledAt = enrolledAt;
    }

    public CourseResponse getCourse() {
        return course;
    }

    public void setCourse(CourseResponse course) {
        this.course = course;
    }

    public double getProgressPercentage() {
        return progressPercentage;
    }

    public void setProgressPercentage(double progressPercentage) {
        this.progressPercentage = progressPercentage;
    }
}
