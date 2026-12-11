package com.edulearn.assignment;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "submissions")
@CompoundIndex(name = "student_assignment_unique", def = "{'assignmentId': 1, 'studentId': 1}", unique = true)
public class AssignmentSubmission {

    @Id
    private String id;

    @Indexed
    private String assignmentId;

    @Indexed
    private String studentId;

    private String textAnswer;

    private String fileUrl;

    @CreatedDate
    private Instant submittedAt = Instant.now();

    private Integer marks;

    private String feedback;

    private String status = "PENDING"; // "PENDING", "GRADED"

    public AssignmentSubmission() {}

    public AssignmentSubmission(String assignmentId, String studentId, String textAnswer, String fileUrl) {
        this.assignmentId = assignmentId;
        this.studentId = studentId;
        this.textAnswer = textAnswer;
        this.fileUrl = fileUrl;
        this.submittedAt = Instant.now();
        this.status = "PENDING";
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

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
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
