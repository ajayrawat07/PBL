package com.edulearn.progress;

import com.edulearn.common.ApiResponse;
import com.edulearn.security.CustomUserDetails;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<ProgressResponse>>> getMyProgress(Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        List<ProgressResponse> progressList = progressService.getMyProgress(studentId);
        return ResponseEntity.ok(ApiResponse.ok(progressList));
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ProgressResponse>> getCourseProgress(
            @PathVariable String courseId,
            Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        ProgressResponse progress = progressService.getProgress(studentId, courseId);
        return ResponseEntity.ok(ApiResponse.ok(progress));
    }

    @PostMapping("/{courseId}/lessons/{lessonId}/complete")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ProgressResponse>> completeLesson(
            @PathVariable String courseId,
            @PathVariable String lessonId,
            Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        ProgressResponse progress = progressService.markLessonComplete(studentId, courseId, lessonId);
        return ResponseEntity.ok(ApiResponse.ok("Lesson marked as complete", progress));
    }
}
