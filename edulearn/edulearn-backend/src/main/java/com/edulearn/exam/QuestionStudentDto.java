package com.edulearn.exam;

import java.util.List;

public class QuestionStudentDto {
    private String id;
    private String questionText;
    private List<String> options;
    private int marks;
    private Integer selectedOptionIndex; // optionally populated during attempt
    private Integer correctOptionIndex;  // ONLY populated after submission for result review

    public QuestionStudentDto() {}

    public QuestionStudentDto(Question question, boolean showResult, Integer selectedOptionIndex) {
        this.id = question.getId();
        this.questionText = question.getQuestionText();
        this.options = question.getOptions();
        this.marks = question.getMarks();
        this.selectedOptionIndex = selectedOptionIndex;
        if (showResult) {
            this.correctOptionIndex = question.getCorrectOptionIndex();
        }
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

    public int getMarks() {
        return marks;
    }

    public void setMarks(int marks) {
        this.marks = marks;
    }

    public Integer getSelectedOptionIndex() {
        return selectedOptionIndex;
    }

    public void setSelectedOptionIndex(Integer selectedOptionIndex) {
        this.selectedOptionIndex = selectedOptionIndex;
    }

    public Integer getCorrectOptionIndex() {
        return correctOptionIndex;
    }

    public void setCorrectOptionIndex(Integer correctOptionIndex) {
        this.correctOptionIndex = correctOptionIndex;
    }
}
