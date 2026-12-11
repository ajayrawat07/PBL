package com.edulearn.lesson;

public class LessonResponse {
    private String id;
    private String courseId;
    private String title;
    private String description;
    private String contentType;
    private String contentUrl;
    private String notesUrl;
    private int order;
    private boolean completed;

    public LessonResponse() {}

    public LessonResponse(Lesson lesson, boolean completed) {
        this.id = lesson.getId();
        this.courseId = lesson.getCourseId();
        this.title = lesson.getTitle();
        this.description = lesson.getDescription();
        this.contentType = lesson.getContentType();
        this.contentUrl = lesson.getContentUrl();
        this.notesUrl = lesson.getNotesUrl();
        this.order = lesson.getOrder();
        this.completed = completed;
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

    public String getContentType() {
        return contentType;
    }

    public void setContentType(String contentType) {
        this.contentType = contentType;
    }

    public String getContentUrl() {
        return contentUrl;
    }

    public void setContentUrl(String contentUrl) {
        this.contentUrl = contentUrl;
    }

    public String getNotesUrl() {
        return notesUrl;
    }

    public void setNotesUrl(String notesUrl) {
        this.notesUrl = notesUrl;
    }

    public int getOrder() {
        return order;
    }

    public void setOrder(int order) {
        this.order = order;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
