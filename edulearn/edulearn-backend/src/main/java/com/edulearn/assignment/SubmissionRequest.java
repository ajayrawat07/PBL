package com.edulearn.assignment;

public class SubmissionRequest {
    private String textAnswer;
    private String fileUrl;

    public SubmissionRequest() {}

    public SubmissionRequest(String textAnswer, String fileUrl) {
        this.textAnswer = textAnswer;
        this.fileUrl = fileUrl;
    }

    public String getTextAnswer() {
        return textAnswer;
    }

    public void setTextAnswer(String textAnswer) {
        this.textAnswer = textAnswer;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }
}
