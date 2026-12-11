package com.edulearn.assignment;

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
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping("/api/courses/{courseId}/assignments")
    public ResponseEntity<ApiResponse<List<AssignmentResponse>>> getAssignments(
            @PathVariable String courseId,
            Authentication authentication) {
        String studentId = null;
        if (authentication != null && authentication.getPrincipal() instanceof CustomUserDetails) {
            studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        }
        List<AssignmentResponse> assignments = assignmentService.getAssignmentsByCourse(courseId, studentId);
        return ResponseEntity.ok(ApiResponse.ok(assignments));
    }

    @PostMapping("/api/courses/{courseId}/assignments")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssignmentResponse>> createAssignment(
            @PathVariable String courseId,
            @Valid @RequestBody AssignmentRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        AssignmentResponse created = assignmentService.createAssignment(courseId, request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Assignment created successfully", created));
    }

    @PostMapping("/api/assignments/{id}/submissions")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<SubmissionResponse>> submitAssignment(
            @PathVariable String id,
            @RequestBody SubmissionRequest request,
            Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        SubmissionResponse response = assignmentService.submitAssignment(id, request, studentId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Assignment submitted successfully", response));
    }

    @GetMapping("/api/assignments/{id}/submissions")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<SubmissionResponse>>> getSubmissions(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        List<SubmissionResponse> submissions = assignmentService.getSubmissionsByAssignment(id, currentUser);
        return ResponseEntity.ok(ApiResponse.ok(submissions));
    }

    @PatchMapping("/api/submissions/{id}/grade")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<SubmissionResponse>> gradeSubmission(
            @PathVariable String id,
            @Valid @RequestBody GradeRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        SubmissionResponse response = assignmentService.gradeSubmission(id, request, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Submission graded successfully", response));
    }

    @GetMapping("/api/assignments/my-submissions")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<SubmissionResponse>>> getMySubmissions(Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        List<SubmissionResponse> submissions = assignmentService.getMySubmissions(studentId);
        return ResponseEntity.ok(ApiResponse.ok(submissions));
    }
}
