package com.edulearn.enrollment;

import com.edulearn.auth.UserSummaryResponse;
import com.edulearn.common.ApiResponse;
import com.edulearn.security.CustomUserDetails;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @PostMapping("/api/courses/{id}/enroll")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<EnrollmentResponse>> enrollCourse(
            @PathVariable String id,
            Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        EnrollmentResponse response = enrollmentService.enrollStudent(id, studentId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Enrolled in course successfully", response));
    }

    @GetMapping("/api/enrollments/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<EnrollmentResponse>>> getMyEnrollments(Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        List<EnrollmentResponse> enrollments = enrollmentService.getStudentEnrollments(studentId);
        return ResponseEntity.ok(ApiResponse.ok(enrollments));
    }

    @GetMapping("/api/courses/{id}/students")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<UserSummaryResponse>>> getEnrolledStudents(@PathVariable String id) {
        List<UserSummaryResponse> students = enrollmentService.getEnrolledStudents(id).stream()
                .map(UserSummaryResponse::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(students));
    }
}
