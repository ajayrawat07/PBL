package com.edulearn.admin;

import com.edulearn.auth.UserSummaryResponse;
import com.edulearn.common.ApiResponse;
import com.edulearn.course.CourseResponse;
import com.edulearn.course.CourseService;
import com.edulearn.security.CustomUserDetails;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final CourseService courseService;

    public AdminController(AdminService adminService, CourseService courseService) {
        this.adminService = adminService;
        this.courseService = courseService;
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserSummaryResponse>>> getAllUsers() {
        List<UserSummaryResponse> users = adminService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.ok(users));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> updateUserStatus(
            @PathVariable String id,
            @Valid @RequestBody UserStatusRequest request,
            Authentication authentication) {
        String adminId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        UserSummaryResponse response = adminService.updateUserStatus(id, request.getActive(), adminId);
        return ResponseEntity.ok(ApiResponse.ok("User status updated successfully", response));
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> updateUserRole(
            @PathVariable String id,
            @Valid @RequestBody UserRoleRequest request,
            Authentication authentication) {
        String adminId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        UserSummaryResponse response = adminService.updateUserRole(id, request.getRole(), adminId);
        return ResponseEntity.ok(ApiResponse.ok("User role updated successfully", response));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<AdminStatsResponse>> getStats() {
        AdminStatsResponse stats = adminService.getPlatformStats();
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }

    @GetMapping("/courses")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> getAllCourses() {
        List<CourseResponse> courses = courseService.getAllCoursesAdmin();
        return ResponseEntity.ok(ApiResponse.ok(courses));
    }
}
