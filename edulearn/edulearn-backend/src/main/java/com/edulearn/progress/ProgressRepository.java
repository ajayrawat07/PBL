package com.edulearn.progress;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProgressRepository extends MongoRepository<Progress, String> {
    List<Progress> findByStudentId(String studentId);
    Optional<Progress> findByStudentIdAndCourseId(String studentId, String courseId);
    void deleteByCourseId(String courseId);
}
