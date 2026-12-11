package com.edulearn.exam;

import java.time.Instant;
import java.util.List;
import java.util.Map;

public class ExamAttemptResponse {
    private String id;
    private String examId;
    private String examTitle;
    private String courseId;
    private String studentId;
    private Instant startedAt;
    private Instant expiresAt;
    private Instant submittedAt;
    private int durationMinutes;
    private String status;
    private int score;
    private int totalMarks;
    private long timeRemainingSeconds;
    private List<QuestionStudentDto> questions;
    private Map<String, Integer> answers;

    public ExamAttemptResponse() {}

    public ExamAttemptResponse(
            ExamAttempt attempt,
            Exam exam,
            List<QuestionStudentDto> questions,
            long timeRemainingSeconds) {
        this.id = attempt.getId();
        this.examId = attempt.getExamId();
        this.examTitle = exam.getTitle();
        this.courseId = exam.getCourseId();
        this.studentId = attempt.getStudentId();
        this.startedAt = attempt.getStartedAt();
        this.expiresAt = attempt.getExpiresAt();
        this.submittedAt = attempt.getSubmittedAt();
        this.durationMinutes = exam.getDurationMinutes();
        this.status = attempt.getStatus();
        this.score = attempt.getScore();
        this.totalMarks = exam.getTotalMarks();
        this.timeRemainingSeconds = Math.max(0, timeRemainingSeconds);
        this.questions = questions;
        this.answers = attempt.getAnswers();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public Instant getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(Instant startedAt) {
        this.startedAt = startedAt;
    }

    public Instant getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(Instant expiresAt) {
        this.expiresAt = expiresAt;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(Instant submittedAt) {
        this.submittedAt = submittedAt;
    }

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(int durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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

    public long getTimeRemainingSeconds() {
        return timeRemainingSeconds;
    }

    public void setTimeRemainingSeconds(long timeRemainingSeconds) {
        this.timeRemainingSeconds = timeRemainingSeconds;
    }

    public List<QuestionStudentDto> getQuestions() {
        return questions;
    }

    public void setQuestions(List<QuestionStudentDto> questions) {
        this.questions = questions;
    }

    public Map<String, Integer> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<String, Integer> answers) {
        this.answers = answers;
    }
}
