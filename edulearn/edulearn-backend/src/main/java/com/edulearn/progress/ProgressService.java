package com.edulearn.progress;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.lesson.LessonRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    private final ProgressRepository progressRepository;
    private final CourseRepository courseRepository;
    private final LessonRepository lessonRepository;

    public ProgressService(
            ProgressRepository progressRepository,
            CourseRepository courseRepository,
            LessonRepository lessonRepository) {
        this.progressRepository = progressRepository;
        this.courseRepository = courseRepository;
        this.lessonRepository = lessonRepository;
    }

    public ProgressResponse markLessonComplete(String studentId, String courseId, String lessonId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        if (!lessonRepository.existsById(lessonId)) {
            throw new ResourceNotFoundException("Lesson not found with id: " + lessonId);
        }

        Progress progress = progressRepository.findByStudentIdAndCourseId(studentId, courseId)
                .orElseGet(() -> new Progress(studentId, courseId));

        progress.getCompletedLessonIds().add(lessonId);

        long totalLessons = lessonRepository.countByCourseId(courseId);
        if (totalLessons > 0) {
            double percentage = ((double) progress.getCompletedLessonIds().size() / totalLessons) * 100.0;
            progress.setCompletionPercentage(Math.min(100.0, Math.round(percentage * 10.0) / 10.0));
        } else {
            progress.setCompletionPercentage(100.0);
        }

        progress.setUpdatedAt(Instant.now());
        Progress saved = progressRepository.save(progress);

        return new ProgressResponse(saved, course.getTitle(), (int) totalLessons);
    }

    public ProgressResponse getProgress(String studentId, String courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        int totalLessons = (int) lessonRepository.countByCourseId(courseId);

        Progress progress = progressRepository.findByStudentIdAndCourseId(studentId, courseId)
                .orElseGet(() -> new Progress(studentId, courseId));

        return new ProgressResponse(progress, course.getTitle(), totalLessons);
    }

    public List<ProgressResponse> getMyProgress(String studentId) {
        List<Progress> progressList = progressRepository.findByStudentId(studentId);

        return progressList.stream().map(progress -> {
            String courseTitle = courseRepository.findById(progress.getCourseId())
                    .map(Course::getTitle)
                    .orElse("Course");
            int totalLessons = (int) lessonRepository.countByCourseId(progress.getCourseId());
            return new ProgressResponse(progress, courseTitle, totalLessons);
        }).collect(Collectors.toList());
    }
}
