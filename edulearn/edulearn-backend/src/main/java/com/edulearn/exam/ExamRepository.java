package com.edulearn.exam;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamRepository extends MongoRepository<Exam, String> {
    List<Exam> findByCourseId(String courseId);
    List<Exam> findByCourseIdAndPublishedTrue(String courseId);
    void deleteByCourseId(String courseId);
    long countByCourseId(String courseId);
}
