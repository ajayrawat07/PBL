package com.edulearn.lesson;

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
public class LessonController {

    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping("/api/courses/{courseId}/lessons")
    public ResponseEntity<ApiResponse<List<LessonResponse>>> getLessons(
            @PathVariable String courseId,
            Authentication authentication) {
        String studentId = null;
        if (authentication != null && authentication.getPrincipal() instanceof CustomUserDetails) {
            studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        }
        List<LessonResponse> lessons = lessonService.getLessonsByCourse(courseId, studentId);
        return ResponseEntity.ok(ApiResponse.ok(lessons));
    }

    @PostMapping("/api/courses/{courseId}/lessons")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<LessonResponse>> addLesson(
            @PathVariable String courseId,
            @Valid @RequestBody LessonRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        LessonResponse created = lessonService.addLesson(courseId, request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Lesson created successfully", created));
    }

    @PutMapping("/api/lessons/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<LessonResponse>> updateLesson(
            @PathVariable String id,
            @Valid @RequestBody LessonRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        LessonResponse updated = lessonService.updateLesson(id, request, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Lesson updated successfully", updated));
    }

    @DeleteMapping("/api/lessons/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteLesson(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        lessonService.deleteLesson(id, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Lesson deleted successfully", null));
    }
}
