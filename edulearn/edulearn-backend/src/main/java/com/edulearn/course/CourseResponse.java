package com.edulearn.course;

import java.time.Instant;

public class CourseResponse {
    private String id;
    private String title;
    private String description;
    private String category;
    private String thumbnailUrl;
    private String facultyId;
    private String facultyName;
    private boolean published;
    private Instant createdAt;
    private Instant updatedAt;
    private long lessonCount;
    private long enrollmentCount;
    private boolean enrolled;

    public CourseResponse() {}

    public CourseResponse(Course course, String facultyName, long lessonCount, long enrollmentCount, boolean enrolled) {
        this.id = course.getId();
        this.title = course.getTitle();
        this.description = course.getDescription();
        this.category = course.getCategory();
        this.thumbnailUrl = course.getThumbnailUrl();
        this.facultyId = course.getFacultyId();
        this.facultyName = facultyName;
        this.published = course.isPublished();
        this.createdAt = course.getCreatedAt();
        this.updatedAt = course.getUpdatedAt();
        this.lessonCount = lessonCount;
        this.enrollmentCount = enrollmentCount;
        this.enrolled = enrolled;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public String getFacultyId() {
        return facultyId;
    }

    public void setFacultyId(String facultyId) {
        this.facultyId = facultyId;
    }

    public String getFacultyName() {
        return facultyName;
    }

    public void setFacultyName(String facultyName) {
        this.facultyName = facultyName;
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

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    public long getLessonCount() {
        return lessonCount;
    }

    public void setLessonCount(long lessonCount) {
        this.lessonCount = lessonCount;
    }

    public long getEnrollmentCount() {
        return enrollmentCount;
    }

    public void setEnrollmentCount(long enrollmentCount) {
        this.enrollmentCount = enrollmentCount;
    }

    public boolean isEnrolled() {
        return enrolled;
    }

    public void setEnrolled(boolean enrolled) {
        this.enrolled = enrolled;
    }
}
