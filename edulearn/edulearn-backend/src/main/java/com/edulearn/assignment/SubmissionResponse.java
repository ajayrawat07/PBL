package com.edulearn.assignment;

import java.time.Instant;

public class SubmissionResponse {
    private String id;
    private String assignmentId;
    private String assignmentTitle;
    private String studentId;
    private String studentName;
    private String studentEmail;
    private String textAnswer;
    private String fileUrl;
    private Instant submittedAt;
    private Integer marks;
    private int maxMarks;
    private String feedback;
    private String status;

    public SubmissionResponse() {}

    public SubmissionResponse(
            AssignmentSubmission submission,
            String assignmentTitle,
            int maxMarks,
            String studentName,
            String studentEmail) {
        this.id = submission.getId();
        this.assignmentId = submission.getAssignmentId();
        this.assignmentTitle = assignmentTitle;
        this.studentId = submission.getStudentId();
        this.studentName = studentName;
        this.studentEmail = studentEmail;
        this.textAnswer = submission.getTextAnswer();
        this.fileUrl = submission.getFileUrl();
        this.submittedAt = submission.getSubmittedAt();
        this.marks = submission.getMarks();
        this.maxMarks = maxMarks;
        this.feedback = submission.getFeedback();
        this.status = submission.getStatus();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getAssignmentId() {
        return assignmentId;
    }

    public void setAssignmentId(String assignmentId) {
        this.assignmentId = assignmentId;
    }

    public String getAssignmentTitle() {
        return assignmentTitle;
    }

    public void setAssignmentTitle(String assignmentTitle) {
        this.assignmentTitle = assignmentTitle;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getStudentEmail() {
        return studentEmail;
    }

    public void setStudentEmail(String studentEmail) {
        this.studentEmail = studentEmail;
    }

    public String getTextAnswer() {
        return textAnswer;
    }

    public void setTextAnswer(String textAnswer) {
        this.textAnswer = textAnswer;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(Instant submittedAt) {
        this.submittedAt = submittedAt;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }

    public int getMaxMarks() {
        return maxMarks;
    }

    public void setMaxMarks(int maxMarks) {
        this.maxMarks = maxMarks;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
