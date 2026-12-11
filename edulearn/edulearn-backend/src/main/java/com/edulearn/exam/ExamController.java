package com.edulearn.exam;

import com.edulearn.common.ApiResponse;
import com.edulearn.security.CustomUserDetails;
import com.edulearn.user.User;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ExamController {

    private final ExamService examService;

    public ExamController(ExamService examService) {
        this.examService = examService;
    }

    @GetMapping("/api/courses/{courseId}/exams")
    public ResponseEntity<ApiResponse<List<ExamResponse>>> getExamsByCourse(
            @PathVariable String courseId,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        List<ExamResponse> exams = examService.getExamsByCourse(courseId, currentUser);
        return ResponseEntity.ok(ApiResponse.ok(exams));
    }

    @PostMapping("/api/courses/{courseId}/exams")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<ExamResponse>> createExam(
            @PathVariable String courseId,
            @Valid @RequestBody ExamRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        ExamResponse created = examService.createExam(courseId, request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Examination created successfully", created));
    }

    @PostMapping("/api/exams/{id}/attempts")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ExamAttemptResponse>> startAttempt(
            @PathVariable String id,
            Authentication authentication) {
        User student = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        ExamAttemptResponse attempt = examService.startExamAttempt(id, student);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Exam started", attempt));
    }

    @GetMapping("/api/attempts/{id}")
    public ResponseEntity<ApiResponse<ExamAttemptResponse>> getAttempt(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        ExamAttemptResponse attempt = examService.getAttemptById(id, currentUser);
        return ResponseEntity.ok(ApiResponse.ok(attempt));
    }

    @PostMapping("/api/attempts/{id}/submit")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ExamAttemptResponse>> submitAttempt(
            @PathVariable String id,
            @RequestBody ExamSubmitRequest request,
            Authentication authentication) {
        User student = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        ExamAttemptResponse result = examService.submitExamAttempt(id, request, student);
        return ResponseEntity.ok(ApiResponse.ok("Exam submitted successfully", result));
    }

    @GetMapping("/api/results/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<ExamAttemptResponse>>> getMyResults(Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        List<ExamAttemptResponse> results = examService.getMyResults(studentId);
        return ResponseEntity.ok(ApiResponse.ok(results));
    }
}
