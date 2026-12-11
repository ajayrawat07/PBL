package com.edulearn.progress;

import java.time.Instant;
import java.util.Set;

public class ProgressResponse {
    private String id;
    private String studentId;
    private String courseId;
    private String courseTitle;
    private Set<String> completedLessonIds;
    private double completionPercentage;
    private int totalLessons;
    private int completedLessonsCount;
    private Instant updatedAt;

    public ProgressResponse() {}

    public ProgressResponse(
            Progress progress,
            String courseTitle,
            int totalLessons) {
        this.id = progress.getId();
        this.studentId = progress.getStudentId();
        this.courseId = progress.getCourseId();
        this.courseTitle = courseTitle;
        this.completedLessonIds = progress.getCompletedLessonIds();
        this.completionPercentage = progress.getCompletionPercentage();
        this.totalLessons = totalLessons;
        this.completedLessonsCount = progress.getCompletedLessonIds() != null ? progress.getCompletedLessonIds().size() : 0;
        this.updatedAt = progress.getUpdatedAt();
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

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public Set<String> getCompletedLessonIds() {
        return completedLessonIds;
    }

    public void setCompletedLessonIds(Set<String> completedLessonIds) {
        this.completedLessonIds = completedLessonIds;
    }

    public double getCompletionPercentage() {
        return completionPercentage;
    }

    public void setCompletionPercentage(double completionPercentage) {
        this.completionPercentage = completionPercentage;
    }

    public int getTotalLessons() {
        return totalLessons;
    }

    public void setTotalLessons(int totalLessons) {
        this.totalLessons = totalLessons;
    }

    public int getCompletedLessonsCount() {
        return completedLessonsCount;
    }

    public void setCompletedLessonsCount(int completedLessonsCount) {
        this.completedLessonsCount = completedLessonsCount;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
