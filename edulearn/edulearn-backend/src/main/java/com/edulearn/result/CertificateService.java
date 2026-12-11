package com.edulearn.result;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.exam.Exam;
import com.edulearn.exam.ExamAttempt;
import com.edulearn.exam.ExamAttemptRepository;
import com.edulearn.exam.ExamRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.exception.UnauthorizedException;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CertificateService {

    private final CertificateRepository certificateRepository;
    private final ExamAttemptRepository examAttemptRepository;
    private final ExamRepository examRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final PdfCertificateGenerator pdfCertificateGenerator;

    public CertificateService(
            CertificateRepository certificateRepository,
            ExamAttemptRepository examAttemptRepository,
            ExamRepository examRepository,
            CourseRepository courseRepository,
            UserRepository userRepository,
            PdfCertificateGenerator pdfCertificateGenerator) {
        this.certificateRepository = certificateRepository;
        this.examAttemptRepository = examAttemptRepository;
        this.examRepository = examRepository;
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
        this.pdfCertificateGenerator = pdfCertificateGenerator;
    }

    /**
     * Issue an e-certificate upon completed assessment.
     */
    public Certificate issueCertificateForAttempt(ExamAttempt attempt, Exam exam, User student) {
        if (!"SUBMITTED".equals(attempt.getStatus()) && !"EXPIRED".equals(attempt.getStatus())) {
            throw new BadRequestException("Exam attempt is not yet completed.");
        }

        // Check if certificate already exists for this attempt
        Optional<Certificate> existing = certificateRepository.findByAttemptId(attempt.getId());
        if (existing.isPresent()) {
            return existing.get();
        }

        Course course = courseRepository.findById(exam.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        int totalMarks = exam.getTotalMarks() > 0 ? exam.getTotalMarks() : 1;
        int percentage = Math.round(((float) attempt.getScore() / (float) totalMarks) * 100);

        // Grade calculation
        String grade;
        if (percentage >= 85) grade = "Distinction (A+)";
        else if (percentage >= 70) grade = "First Class (A)";
        else if (percentage >= 50) grade = "Pass (B)";
        else grade = "Completed";

        String certNumber = "EDU-" + System.currentTimeMillis() % 1000000 + "-" + UUID.randomUUID().toString().substring(0, 4).toUpperCase();

        Certificate certificate = new Certificate(
                certNumber,
                student.getId(),
                student.getName(),
                course.getId(),
                course.getTitle(),
                exam.getId(),
                exam.getTitle(),
                attempt.getId(),
                attempt.getScore(),
                totalMarks,
                percentage,
                grade
        );

        return certificateRepository.save(certificate);
    }

    public List<CertificateResponse> getStudentCertificates(String studentId) {
        return certificateRepository.findByStudentIdOrderByIssuedAtDesc(studentId)
                .stream()
                .map(this::normalizeCertificate)
                .map(CertificateResponse::new)
                .collect(Collectors.toList());
    }

    public Certificate getCertificateByAttemptId(String attemptId, User currentUser) {
        Certificate cert = certificateRepository.findByAttemptId(attemptId)
                .orElseGet(() -> {
                    // Try lazy auto-generation if the attempt was already completed
                    ExamAttempt attempt = examAttemptRepository.findById(attemptId).orElse(null);
                    if (attempt != null && ("SUBMITTED".equals(attempt.getStatus()) || "EXPIRED".equals(attempt.getStatus()))) {
                        Exam exam = examRepository.findById(attempt.getExamId()).orElse(null);
                        User student = userRepository.findById(attempt.getStudentId()).orElse(null);
                        if (exam != null && student != null) {
                            return issueCertificateForAttempt(attempt, exam, student);
                        }
                    }
                    return null;
                });

        if (cert == null) {
            throw new ResourceNotFoundException("Certificate not found for this attempt.");
        }

        // Authorization check
        if (currentUser.getRole() == Role.STUDENT && !cert.getStudentId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to view this certificate.");
        }

        return normalizeCertificate(cert);
    }

    public Certificate getCertificateById(String certificateId, User currentUser) {
        Certificate cert = certificateRepository.findById(certificateId)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate not found with id: " + certificateId));

        if (currentUser.getRole() == Role.STUDENT && !cert.getStudentId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to view this certificate.");
        }

        return normalizeCertificate(cert);
    }

    private Certificate normalizeCertificate(Certificate cert) {
        int totalMarks = cert.getTotalMarks() > 0 ? cert.getTotalMarks() : 1;
        if (cert.getScore() > totalMarks || cert.getPercentage() > 100) {
            int correctedScore = Math.min(cert.getScore(), totalMarks);
            ExamAttempt attempt = cert.getAttemptId() != null
                    ? examAttemptRepository.findById(cert.getAttemptId()).orElse(null)
                    : null;
            if (attempt != null && attempt.getScore() <= totalMarks) {
                correctedScore = attempt.getScore();
            } else if (cert.getExamId() != null && attempt != null) {
                Exam exam = examRepository.findById(cert.getExamId()).orElse(null);
                if (exam != null && exam.getQuestions() != null) {
                    int rawTotal = exam.getQuestions().stream()
                            .mapToInt(q -> q.getMarks() > 0 ? q.getMarks() : 1)
                            .sum();
                    if (rawTotal > 0) {
                        correctedScore = (int) Math.round((cert.getScore() * (double) totalMarks) / rawTotal);
                    }
                }
            }
            int percentage = Math.min(100, Math.round(((float) correctedScore / (float) totalMarks) * 100));
            String grade;
            if (percentage >= 85) grade = "Distinction (A+)";
            else if (percentage >= 70) grade = "First Class (A)";
            else if (percentage >= 50) grade = "Pass (B)";
            else grade = "Completed";

            cert.setScore(correctedScore);
            cert.setPercentage(percentage);
            cert.setGrade(grade);
            return certificateRepository.save(cert);
        }
        return cert;
    }

    public byte[] generatePdfForCertificate(String certificateId, User currentUser) {
        Certificate cert = getCertificateById(certificateId, currentUser);
        return pdfCertificateGenerator.generatePdf(cert);
    }
}
