package com.edulearn.exam;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public class QuestionRequest {

    private String id;

    @NotBlank(message = "Question text is required")
    private String questionText;

    @NotEmpty(message = "Question must have options")
    private List<String> options;

    @Min(value = 0, message = "Correct option index must be non-negative")
    private int correctOptionIndex;

    @Min(value = 1, message = "Marks must be at least 1")
    private int marks = 1;

    public QuestionRequest() {}

    public QuestionRequest(String questionText, List<String> options, int correctOptionIndex, int marks) {
        this.questionText = questionText;
        this.options = options;
        this.correctOptionIndex = correctOptionIndex;
        this.marks = marks;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getQuestionText() {
        return questionText;
    }

    public void setQuestionText(String questionText) {
        this.questionText = questionText;
    }

    public List<String> getOptions() {
        return options;
    }

    public void setOptions(List<String> options) {
        this.options = options;
    }

    public int getCorrectOptionIndex() {
        return correctOptionIndex;
    }

    public void setCorrectOptionIndex(int correctOptionIndex) {
        this.correctOptionIndex = correctOptionIndex;
    }

    public int getMarks() {
        return marks;
    }

    public void setMarks(int marks) {
        this.marks = marks;
    }
}
