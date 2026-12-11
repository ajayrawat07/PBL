package com.edulearn.result;

import java.time.Instant;

public class CertificateResponse {
    private String id;
    private String certificateNumber;
    private String studentId;
    private String studentName;
    private String courseId;
    private String courseTitle;
    private String examId;
    private String examTitle;
    private String attemptId;
    private int score;
    private int totalMarks;
    private int percentage;
    private String grade;
    private Instant issuedAt;
    private String downloadUrl;

    public CertificateResponse() {}

    public CertificateResponse(Certificate cert) {
        this.id = cert.getId();
        this.certificateNumber = cert.getCertificateNumber();
        this.studentId = cert.getStudentId();
        this.studentName = cert.getStudentName();
        this.courseId = cert.getCourseId();
        this.courseTitle = cert.getCourseTitle();
        this.examId = cert.getExamId();
        this.examTitle = cert.getExamTitle();
        this.attemptId = cert.getAttemptId();
        this.score = cert.getScore();
        this.totalMarks = cert.getTotalMarks();
        this.percentage = cert.getPercentage();
        this.grade = cert.getGrade();
        this.issuedAt = cert.getIssuedAt();
        this.downloadUrl = "/api/certificates/" + cert.getId() + "/pdf";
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

    public String getDownloadUrl() {
        return downloadUrl;
    }

    public void setDownloadUrl(String downloadUrl) {
        this.downloadUrl = downloadUrl;
    }
}
