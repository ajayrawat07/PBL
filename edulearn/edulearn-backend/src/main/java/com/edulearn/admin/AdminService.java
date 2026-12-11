package com.edulearn.admin;

import com.edulearn.assignment.AssignmentRepository;
import com.edulearn.assignment.SubmissionRepository;
import com.edulearn.auth.UserSummaryResponse;
import com.edulearn.course.CourseRepository;
import com.edulearn.enrollment.EnrollmentRepository;
import com.edulearn.exam.ExamRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final SubmissionRepository submissionRepository;
    private final ExamRepository examRepository;

    public AdminService(
            UserRepository userRepository,
            CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository,
            SubmissionRepository submissionRepository,
            ExamRepository examRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.submissionRepository = submissionRepository;
        this.examRepository = examRepository;
    }

    public List<UserSummaryResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserSummaryResponse::new)
                .collect(Collectors.toList());
    }

    public UserSummaryResponse updateUserStatus(String userId, boolean active, String currentAdminId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        if (user.getId().equals(currentAdminId) && !active) {
            throw new BadRequestException("You cannot deactivate your own administrative account.");
        }

        user.setActive(active);
        user.setUpdatedAt(Instant.now());
        User updated = userRepository.save(user);

        return new UserSummaryResponse(updated);
    }

    public UserSummaryResponse updateUserRole(String userId, Role role, String currentAdminId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        if (user.getId().equals(currentAdminId) && role != Role.ADMIN) {
            throw new BadRequestException("You cannot revoke your own administrator role.");
        }

        user.setRole(role);
        user.setUpdatedAt(Instant.now());
        User updated = userRepository.save(user);

        return new UserSummaryResponse(updated);
    }

    public AdminStatsResponse getPlatformStats() {
        long totalUsers = userRepository.count();
        long totalStudents = userRepository.countByRole(Role.STUDENT);
        long totalFaculty = userRepository.countByRole(Role.FACULTY);
        long totalCourses = courseRepository.count();
        long publishedCourses = courseRepository.countByPublished(true);
        long totalEnrollments = enrollmentRepository.count();
        long totalSubmissions = submissionRepository.count();
        long totalExams = examRepository.count();

        return new AdminStatsResponse(
                totalUsers,
                totalStudents,
                totalFaculty,
                totalCourses,
                publishedCourses,
                totalEnrollments,
                totalSubmissions,
                totalExams
        );
    }
}
