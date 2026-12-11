package com.edulearn.progress;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Document(collection = "progress")
@CompoundIndex(name = "student_course_progress_unique", def = "{'studentId': 1, 'courseId': 1}", unique = true)
public class Progress {

    @Id
    private String id;

    @Indexed
    private String studentId;

    @Indexed
    private String courseId;

    private Set<String> completedLessonIds = new HashSet<>();

    private double completionPercentage = 0.0;

    @LastModifiedDate
    private Instant updatedAt = Instant.now();

    public Progress() {}

    public Progress(String studentId, String courseId) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.completedLessonIds = new HashSet<>();
        this.completionPercentage = 0.0;
        this.updatedAt = Instant.now();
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

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
