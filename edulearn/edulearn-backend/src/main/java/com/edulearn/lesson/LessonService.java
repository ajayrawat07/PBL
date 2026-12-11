package com.edulearn.lesson;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.exception.UnauthorizedException;
import com.edulearn.progress.Progress;
import com.edulearn.progress.ProgressRepository;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class LessonService {

    private final LessonRepository lessonRepository;
    private final CourseRepository courseRepository;
    private final ProgressRepository progressRepository;

    public LessonService(
            LessonRepository lessonRepository,
            CourseRepository courseRepository,
            ProgressRepository progressRepository) {
        this.lessonRepository = lessonRepository;
        this.courseRepository = courseRepository;
        this.progressRepository = progressRepository;
    }

    public List<LessonResponse> getLessonsByCourse(String courseId, String studentId) {
        if (!courseRepository.existsById(courseId)) {
            throw new ResourceNotFoundException("Course not found with id: " + courseId);
        }

        List<Lesson> lessons = lessonRepository.findByCourseIdOrderByOrderAsc(courseId);

        Set<String> completedIds = Collections.emptySet();
        if (studentId != null) {
            completedIds = progressRepository.findByStudentIdAndCourseId(studentId, courseId)
                    .map(Progress::getCompletedLessonIds)
                    .orElse(Collections.emptySet());
        }

        final Set<String> finalCompleted = completedIds;
        return lessons.stream()
                .map(lesson -> new LessonResponse(lesson, finalCompleted.contains(lesson.getId())))
                .collect(Collectors.toList());
    }

    public LessonResponse addLesson(String courseId, LessonRequest request, User currentUser) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        validateOwnership(course, currentUser);

        int order = request.getOrder();
        if (order <= 0) {
            order = (int) (lessonRepository.countByCourseId(courseId) + 1);
        }

        Lesson lesson = new Lesson(
                courseId,
                request.getTitle().trim(),
                request.getDescription(),
                request.getContentType().toUpperCase().trim(),
                request.getContentUrl().trim(),
                order
        );

        Lesson saved = lessonRepository.save(lesson);
        return new LessonResponse(saved, false);
    }

    public LessonResponse updateLesson(String lessonId, LessonRequest request, User currentUser) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + lessonId));

        Course course = courseRepository.findById(lesson.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Associated course not found"));

        validateOwnership(course, currentUser);

        lesson.setTitle(request.getTitle().trim());
        lesson.setDescription(request.getDescription());
        lesson.setContentType(request.getContentType().toUpperCase().trim());
        lesson.setContentUrl(request.getContentUrl().trim());
        lesson.setOrder(request.getOrder());

        Lesson updated = lessonRepository.save(lesson);
        return new LessonResponse(updated, false);
    }

    public void deleteLesson(String lessonId, User currentUser) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + lessonId));

        Course course = courseRepository.findById(lesson.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Associated course not found"));

        validateOwnership(course, currentUser);

        lessonRepository.delete(lesson);
    }

    private void validateOwnership(Course course, User user) {
        if (user.getRole() != Role.ADMIN && !course.getFacultyId().equals(user.getId())) {
            throw new UnauthorizedException("You are not authorized to modify lessons for this course.");
        }
    }
}
