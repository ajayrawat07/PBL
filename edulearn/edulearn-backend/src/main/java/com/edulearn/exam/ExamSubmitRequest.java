package com.edulearn.exam;

import java.util.HashMap;
import java.util.Map;

public class ExamSubmitRequest {
    private Map<String, Integer> answers = new HashMap<>();

    public ExamSubmitRequest() {}

    public ExamSubmitRequest(Map<String, Integer> answers) {
        this.answers = answers;
    }

    public Map<String, Integer> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<String, Integer> answers) {
        this.answers = answers;
    }
}
