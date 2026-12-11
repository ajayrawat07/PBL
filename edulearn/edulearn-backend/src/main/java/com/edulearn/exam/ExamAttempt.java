package com.edulearn.exam;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Document(collection = "examAttempts")
@CompoundIndex(def = "{'examId': 1, 'studentId': 1}")
public class ExamAttempt {

    @Id
    private String id;

    @Indexed
    private String examId;

    @Indexed
    private String studentId;

    private Instant startedAt;

    private Instant expiresAt;

    private Instant submittedAt;

    private Map<String, Integer> answers = new HashMap<>(); // questionId -> selectedOptionIndex

    private int score;

    private String status = "IN_PROGRESS"; // "IN_PROGRESS", "SUBMITTED", "EXPIRED"

    public ExamAttempt() {}

    public ExamAttempt(String examId, String studentId, int durationMinutes) {
        this.examId = examId;
        this.studentId = studentId;
        this.startedAt = Instant.now();
        this.expiresAt = this.startedAt.plusSeconds(durationMinutes * 60L);
        this.status = "IN_PROGRESS";
        this.answers = new HashMap<>();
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

    public Map<String, Integer> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<String, Integer> answers) {
        this.answers = answers;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
