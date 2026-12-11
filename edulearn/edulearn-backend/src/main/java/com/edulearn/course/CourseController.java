package com.edulearn.course;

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
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseResponse>>> getAllCourses(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            Authentication authentication) {
        String currentUserId = getUserIdOrNull(authentication);
        List<CourseResponse> courses = courseService.getAllPublishedCourses(category, search, currentUserId);
        return ResponseEntity.ok(ApiResponse.ok(courses));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseResponse>> getCourseById(
            @PathVariable String id,
            Authentication authentication) {
        String currentUserId = getUserIdOrNull(authentication);
        CourseResponse course = courseService.getCourseById(id, currentUserId);
        return ResponseEntity.ok(ApiResponse.ok(course));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseResponse>> createCourse(
            @Valid @RequestBody CourseRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        CourseResponse created = courseService.createCourse(request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Course created successfully", created));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseResponse>> updateCourse(
            @PathVariable String id,
            @Valid @RequestBody CourseRequest request,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        CourseResponse updated = courseService.updateCourse(id, request, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Course updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        courseService.deleteCourse(id, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Course deleted successfully", null));
    }

    @PatchMapping("/{id}/publish")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseResponse>> togglePublish(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        CourseResponse updated = courseService.togglePublish(id, currentUser);
        return ResponseEntity.ok(ApiResponse.ok("Course publish status updated", updated));
    }

    @GetMapping("/faculty/my")
    @PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> getFacultyCourses(Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        List<CourseResponse> courses = courseService.getFacultyCourses(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.ok(courses));
    }

    private String getUserIdOrNull(Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() instanceof CustomUserDetails) {
            return ((CustomUserDetails) authentication.getPrincipal()).getId();
        }
        return null;
    }
}
