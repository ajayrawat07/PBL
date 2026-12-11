package com.edulearn.exam;

import java.time.Instant;
import java.util.List;

public class ExamResponse {
    private String id;
    private String courseId;
    private String courseTitle;
    private String title;
    private String description;
    private int durationMinutes;
    private int totalMarks;
    private int questionCount;
    private boolean published;
    private Instant createdAt;
    private List<Question> questions; // only for faculty/admin
    private boolean hasAttempted;
    private Integer lastScore;

    public ExamResponse() {}

    public ExamResponse(Exam exam, String courseTitle, boolean isFacultyOrAdmin, boolean hasAttempted, Integer lastScore) {
        this.id = exam.getId();
        this.courseId = exam.getCourseId();
        this.courseTitle = courseTitle;
        this.title = exam.getTitle();
        this.description = exam.getDescription();
        this.durationMinutes = exam.getDurationMinutes();
        this.totalMarks = exam.getTotalMarks();
        this.questionCount = exam.getQuestions() != null ? exam.getQuestions().size() : 0;
        this.published = exam.isPublished();
        this.createdAt = exam.getCreatedAt();
        if (isFacultyOrAdmin) {
            this.questions = exam.getQuestions();
        }
        this.hasAttempted = hasAttempted;
        this.lastScore = lastScore;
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

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(int durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    public void setTotalMarks(int totalMarks) {
        this.totalMarks = totalMarks;
    }

    public int getQuestionCount() {
        return questionCount;
    }

    public void setQuestionCount(int questionCount) {
        this.questionCount = questionCount;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public List<Question> getQuestions() {
        return questions;
    }

    public void setQuestions(List<Question> questions) {
        this.questions = questions;
    }

    public boolean isHasAttempted() {
        return hasAttempted;
    }

    public void setHasAttempted(boolean hasAttempted) {
        this.hasAttempted = hasAttempted;
    }

    public Integer getLastScore() {
        return lastScore;
    }

    public void setLastScore(Integer lastScore) {
        this.lastScore = lastScore;
    }
}
