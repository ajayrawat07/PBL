package com.edulearn.course;

import com.edulearn.enrollment.EnrollmentRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.exception.UnauthorizedException;
import com.edulearn.lesson.LessonRepository;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final LessonRepository lessonRepository;
    private final EnrollmentRepository enrollmentRepository;

    public CourseService(
            CourseRepository courseRepository,
            UserRepository userRepository,
            LessonRepository lessonRepository,
            EnrollmentRepository enrollmentRepository) {
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
        this.lessonRepository = lessonRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    public List<CourseResponse> getAllPublishedCourses(String category, String search, String currentUserId) {
        List<Course> courses;

        if (category != null && !category.isBlank() && search != null && !search.isBlank()) {
            courses = courseRepository.findByPublishedTrueAndCategoryAndTitleContainingIgnoreCase(category.trim(), search.trim());
        } else if (category != null && !category.isBlank()) {
            courses = courseRepository.findByPublishedTrueAndCategory(category.trim());
        } else if (search != null && !search.isBlank()) {
            courses = courseRepository.findByPublishedTrueAndTitleContainingIgnoreCase(search.trim());
        } else {
            courses = courseRepository.findByPublishedTrue();
        }

        return courses.stream()
                .map(course -> toCourseResponse(course, currentUserId))
                .collect(Collectors.toList());
    }

    public CourseResponse getCourseById(String id, String currentUserId) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));

        return toCourseResponse(course, currentUserId);
    }

    public CourseResponse createCourse(CourseRequest request, User currentUser) {
        if (currentUser.getRole() != Role.FACULTY && currentUser.getRole() != Role.ADMIN) {
            throw new UnauthorizedException("Only faculty or administrators can create courses.");
        }

        Course course = new Course(
                request.getTitle().trim(),
                request.getDescription().trim(),
                request.getCategory().trim(),
                request.getThumbnailUrl(),
                currentUser.getId(),
                request.isPublished()
        );

        Course saved = courseRepository.save(course);
        return toCourseResponse(saved, currentUser.getId());
    }

    public CourseResponse updateCourse(String id, CourseRequest request, User currentUser) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));

        // Ownership check
        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to edit this course.");
        }

        course.setTitle(request.getTitle().trim());
        course.setDescription(request.getDescription().trim());
        course.setCategory(request.getCategory().trim());
        if (request.getThumbnailUrl() != null) {
            course.setThumbnailUrl(request.getThumbnailUrl());
        }
        course.setPublished(request.isPublished());
        course.setUpdatedAt(Instant.now());

        Course updated = courseRepository.save(course);
        return toCourseResponse(updated, currentUser.getId());
    }

    public void deleteCourse(String id, User currentUser) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to delete this course.");
        }

        lessonRepository.deleteByCourseId(id);
        courseRepository.delete(course);
    }

    public CourseResponse togglePublish(String id, User currentUser) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to publish/unpublish this course.");
        }

        course.setPublished(!course.isPublished());
        course.setUpdatedAt(Instant.now());

        Course updated = courseRepository.save(course);
        return toCourseResponse(updated, currentUser.getId());
    }

    public List<CourseResponse> getFacultyCourses(String facultyId) {
        List<Course> courses = courseRepository.findByFacultyId(facultyId);
        return courses.stream()
                .map(c -> toCourseResponse(c, facultyId))
                .collect(Collectors.toList());
    }

    public List<CourseResponse> getAllCoursesAdmin() {
        return courseRepository.findAll().stream()
                .map(c -> toCourseResponse(c, null))
                .collect(Collectors.toList());
    }

    private CourseResponse toCourseResponse(Course course, String currentUserId) {
        String facultyName = userRepository.findById(course.getFacultyId())
                .map(User::getName)
                .orElse("Faculty Instructor");

        long lessonCount = lessonRepository.countByCourseId(course.getId());
        long enrollmentCount = enrollmentRepository.countByCourseId(course.getId());
        boolean isEnrolled = false;

        if (currentUserId != null) {
            isEnrolled = enrollmentRepository.existsByStudentIdAndCourseId(currentUserId, course.getId());
        }

        return new CourseResponse(course, facultyName, lessonCount, enrollmentCount, isEnrolled);
    }
}
