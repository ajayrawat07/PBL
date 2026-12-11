package com.edulearn.enrollment;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends MongoRepository<Enrollment, String> {
    List<Enrollment> findByStudentId(String studentId);
    List<Enrollment> findByCourseId(String courseId);
    boolean existsByStudentIdAndCourseId(String studentId, String courseId);
    Optional<Enrollment> findByStudentIdAndCourseId(String studentId, String courseId);
    long countByCourseId(String courseId);
    long countByStudentId(String studentId);
}
