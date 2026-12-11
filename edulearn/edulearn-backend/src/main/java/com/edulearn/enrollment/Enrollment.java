package com.edulearn.enrollment;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "enrollments")
@CompoundIndex(name = "student_course_unique", def = "{'studentId': 1, 'courseId': 1}", unique = true)
public class Enrollment {

    @Id
    private String id;

    @Indexed
    private String studentId;

    @Indexed
    private String courseId;

    private String status = "ACTIVE"; // ACTIVE, COMPLETED, DROPPED

    @CreatedDate
    private Instant enrolledAt;

    public Enrollment() {
        this.enrolledAt = Instant.now();
    }

    public Enrollment(String studentId, String courseId) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.status = "ACTIVE";
        this.enrolledAt = Instant.now();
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getEnrolledAt() {
        return enrolledAt;
    }

    public void setEnrolledAt(Instant enrolledAt) {
        this.enrolledAt = enrolledAt;
    }
}
