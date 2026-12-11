package com.edulearn.exam;

import java.util.List;
import java.util.UUID;

public class Question {
    private String id;
    private String questionText;
    private List<String> options;
    private int correctOptionIndex;
    private int marks = 1;

    public Question() {
        this.id = UUID.randomUUID().toString();
    }

    public Question(String questionText, List<String> options, int correctOptionIndex, int marks) {
        this.id = UUID.randomUUID().toString();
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
