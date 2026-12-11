package com.edulearn.assignment;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class GradeRequest {

    @NotNull(message = "Marks are required")
    @Min(value = 0, message = "Marks cannot be negative")
    private Integer marks;

    private String feedback;

    public GradeRequest() {}

    public GradeRequest(Integer marks, String feedback) {
        this.marks = marks;
        this.feedback = feedback;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }
}
