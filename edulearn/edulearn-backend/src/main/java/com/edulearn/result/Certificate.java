package com.edulearn.result;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "certificates")
@CompoundIndex(def = "{'studentId': 1, 'courseId': 1, 'examId': 1}", unique = true)
public class Certificate {

    @Id
    private String id;

    @Indexed(unique = true)
    private String certificateNumber;

    @Indexed
    private String studentId;

    private String studentName;

    @Indexed
    private String courseId;

    private String courseTitle;

    @Indexed
    private String examId;

    private String examTitle;

    private String attemptId;

    private int score;

    private int totalMarks;

    private int percentage;

    private String grade;

    @CreatedDate
    private Instant issuedAt = Instant.now();

    public Certificate() {}

    public Certificate(String certificateNumber, String studentId, String studentName,
                       String courseId, String courseTitle, String examId, String examTitle,
                       String attemptId, int score, int totalMarks, int percentage, String grade) {
        this.certificateNumber = certificateNumber;
        this.studentId = studentId;
        this.studentName = studentName;
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.examId = examId;
        this.examTitle = examTitle;
        this.attemptId = attemptId;
        this.score = score;
        this.totalMarks = totalMarks;
        this.percentage = percentage;
        this.grade = grade;
        this.issuedAt = Instant.now();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public void setCertificateNumber(String certificateNumber) {
        this.certificateNumber = certificateNumber;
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

    public String getExamId() {
        return examId;
    }

    public void setExamId(String examId) {
        this.examId = examId;
    }

    public String getExamTitle() {
        return examTitle;
    }

    public void setExamTitle(String examTitle) {
        this.examTitle = examTitle;
    }

    public String getAttemptId() {
        return attemptId;
    }

    public void setAttemptId(String attemptId) {
        this.attemptId = attemptId;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    public void setTotalMarks(int totalMarks) {
        this.totalMarks = totalMarks;
    }

    public int getPercentage() {
        return percentage;
    }

    public void setPercentage(int percentage) {
        this.percentage = percentage;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public Instant getIssuedAt() {
        return issuedAt;
    }

    public void setIssuedAt(Instant issuedAt) {
        this.issuedAt = issuedAt;
    }
}
