package com.edulearn.enrollment;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.course.CourseResponse;
import com.edulearn.course.CourseService;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.progress.Progress;
import com.edulearn.progress.ProgressRepository;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final CourseService courseService;
    private final ProgressRepository progressRepository;
    private final UserRepository userRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            CourseRepository courseRepository,
            CourseService courseService,
            ProgressRepository progressRepository,
            UserRepository userRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
        this.courseService = courseService;
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
    }

    public EnrollmentResponse enrollStudent(String courseId, String studentId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        if (!course.isPublished()) {
            throw new BadRequestException("Cannot enroll in an unpublished course.");
        }

        if (enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new BadRequestException("You are already enrolled in this course.");
        }

        Enrollment enrollment = new Enrollment(studentId, courseId);
        Enrollment saved = enrollmentRepository.save(enrollment);

        // Initialize progress record if not present
        if (!progressRepository.findByStudentIdAndCourseId(studentId, courseId).isPresent()) {
            progressRepository.save(new Progress(studentId, courseId));
        }

        CourseResponse courseResponse = courseService.getCourseById(courseId, studentId);
        return new EnrollmentResponse(saved, courseResponse, 0.0);
    }

    public List<EnrollmentResponse> getStudentEnrollments(String studentId) {
        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(studentId);

        return enrollments.stream().map(enrollment -> {
            CourseResponse courseResponse = courseService.getCourseById(enrollment.getCourseId(), studentId);
            double progress = progressRepository.findByStudentIdAndCourseId(studentId, enrollment.getCourseId())
                    .map(Progress::getCompletionPercentage)
                    .orElse(0.0);
            return new EnrollmentResponse(enrollment, courseResponse, progress);
        }).collect(Collectors.toList());
    }

    public List<User> getEnrolledStudents(String courseId) {
        List<Enrollment> enrollments = enrollmentRepository.findByCourseId(courseId);
        List<String> studentIds = enrollments.stream().map(Enrollment::getStudentId).collect(Collectors.toList());
        return userRepository.findAllById(studentIds);
    }
}
