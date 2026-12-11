package com.edulearn.exam;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ExamAttemptRepository extends MongoRepository<ExamAttempt, String> {
    List<ExamAttempt> findByStudentIdOrderByStartedAtDesc(String studentId);
    List<ExamAttempt> findByExamId(String examId);
    List<ExamAttempt> findByExamIdAndStudentId(String examId, String studentId);
    Optional<ExamAttempt> findTopByExamIdAndStudentIdOrderByStartedAtDesc(String examId, String studentId);
    long countByStudentId(String studentId);
}
