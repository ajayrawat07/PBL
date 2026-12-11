package com.edulearn.assignment;

import java.time.Instant;

public class AssignmentResponse {
    private String id;
    private String courseId;
    private String courseTitle;
    private String title;
    private String description;
    private Instant dueDate;
    private int maxMarks;
    private Instant createdAt;
    private boolean submitted;
    private SubmissionResponse mySubmission;

    public AssignmentResponse() {}

    public AssignmentResponse(Assignment assignment, String courseTitle, boolean submitted, SubmissionResponse mySubmission) {
        this.id = assignment.getId();
        this.courseId = assignment.getCourseId();
        this.courseTitle = courseTitle;
        this.title = assignment.getTitle();
        this.description = assignment.getDescription();
        this.dueDate = assignment.getDueDate();
        this.maxMarks = assignment.getMaxMarks();
        this.createdAt = assignment.getCreatedAt();
        this.submitted = submitted;
        this.mySubmission = mySubmission;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Instant getDueDate() {
        return dueDate;
    }

    public void setDueDate(Instant dueDate) {
        this.dueDate = dueDate;
    }

    public int getMaxMarks() {
        return maxMarks;
    }

    public void setMaxMarks(int maxMarks) {
        this.maxMarks = maxMarks;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public boolean isSubmitted() {
        return submitted;
    }

    public void setSubmitted(boolean submitted) {
        this.submitted = submitted;
    }

    public SubmissionResponse getMySubmission() {
        return mySubmission;
    }

    public void setMySubmission(SubmissionResponse mySubmission) {
        this.mySubmission = mySubmission;
    }
}
