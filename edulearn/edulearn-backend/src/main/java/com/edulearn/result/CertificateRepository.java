package com.edulearn.result;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CertificateRepository extends MongoRepository<Certificate, String> {
    Optional<Certificate> findByAttemptId(String attemptId);
    Optional<Certificate> findByCertificateNumber(String certificateNumber);
    Optional<Certificate> findByStudentIdAndExamId(String studentId, String examId);
    List<Certificate> findByStudentIdOrderByIssuedAtDesc(String studentId);
    List<Certificate> findByCourseIdOrderByIssuedAtDesc(String courseId);
}
