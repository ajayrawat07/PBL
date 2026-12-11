package com.edulearn.exam;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.enrollment.EnrollmentRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.exception.UnauthorizedException;
import com.edulearn.result.CertificateService;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ExamService {

    private final ExamRepository examRepository;
    private final ExamAttemptRepository examAttemptRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final CertificateService certificateService;

    public ExamService(
            ExamRepository examRepository,
            ExamAttemptRepository examAttemptRepository,
            CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository,
            CertificateService certificateService) {
        this.examRepository = examRepository;
        this.examAttemptRepository = examAttemptRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.certificateService = certificateService;
    }

    public List<ExamResponse> getExamsByCourse(String courseId, User currentUser) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        boolean isFacultyOrAdmin = currentUser.getRole() == Role.ADMIN ||
                (currentUser.getRole() == Role.FACULTY && course.getFacultyId().equals(currentUser.getId()));

        List<Exam> exams;
        if (isFacultyOrAdmin) {
            exams = examRepository.findByCourseId(courseId);
        } else {
            exams = examRepository.findByCourseIdAndPublishedTrue(courseId);
        }

        return exams.stream().map(exam -> {
            boolean hasAttempted = false;
            Integer lastScore = null;

            if (currentUser.getRole() == Role.STUDENT) {
                Optional<ExamAttempt> lastAttempt = examAttemptRepository
                        .findTopByExamIdAndStudentIdOrderByStartedAtDesc(exam.getId(), currentUser.getId());
                if (lastAttempt.isPresent() && !"IN_PROGRESS".equals(lastAttempt.get().getStatus())) {
                    ExamAttempt normalized = normalizeCompletedAttempt(lastAttempt.get(), exam);
                    hasAttempted = true;
                    lastScore = normalized.getScore();
                }
            }

            return new ExamResponse(exam, course.getTitle(), isFacultyOrAdmin, hasAttempted, lastScore);
        }).collect(Collectors.toList());
    }

    public ExamResponse createExam(String courseId, ExamRequest request, User currentUser) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to create exams for this course.");
        }

        List<Question> questions = new ArrayList<>();
        int calculatedTotalMarks = 0;

        for (QuestionRequest qr : request.getQuestions()) {
            if (qr.getOptions() == null || qr.getOptions().size() < 2) {
                throw new BadRequestException("Each question must contain at least 2 options.");
            }
            if (qr.getCorrectOptionIndex() < 0 || qr.getCorrectOptionIndex() >= qr.getOptions().size()) {
                throw new BadRequestException("Invalid correct option index for question: " + qr.getQuestionText());
            }

            Question q = new Question(
                    qr.getQuestionText().trim(),
                    qr.getOptions().stream().map(String::trim).collect(Collectors.toList()),
                    qr.getCorrectOptionIndex(),
                    qr.getMarks() > 0 ? qr.getMarks() : 1
            );
            if (qr.getId() != null && !qr.getId().isBlank()) {
                q.setId(qr.getId());
            }
            questions.add(q);
            calculatedTotalMarks += q.getMarks();
        }

        int totalMarks = request.getTotalMarks() > 0 ? request.getTotalMarks() : calculatedTotalMarks;

        Exam exam = new Exam(
                courseId,
                request.getTitle().trim(),
                request.getDescription(),
                request.getDurationMinutes() > 0 ? request.getDurationMinutes() : 30,
                totalMarks,
                questions,
                request.isPublished()
        );

        Exam saved = examRepository.save(exam);
        return new ExamResponse(saved, course.getTitle(), true, false, null);
    }

    public ExamAttemptResponse startExamAttempt(String examId, User student) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + examId));

        if (!exam.isPublished()) {
            throw new BadRequestException("This exam is not yet published.");
        }

        // Validate course enrollment
        if (!enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), exam.getCourseId())) {
            throw new UnauthorizedException("You must be enrolled in the course to take this examination.");
        }

        // Check if there's already an active attempt that hasn't expired
        Optional<ExamAttempt> existingActive = examAttemptRepository
                .findTopByExamIdAndStudentIdOrderByStartedAtDesc(examId, student.getId());

        if (existingActive.isPresent()) {
            ExamAttempt attempt = existingActive.get();
            if ("IN_PROGRESS".equals(attempt.getStatus())) {
                if (Instant.now().isBefore(attempt.getExpiresAt())) {
                    // Resume active attempt
                    long remainingSeconds = Duration.between(Instant.now(), attempt.getExpiresAt()).getSeconds();
                    List<QuestionStudentDto> questionDtos = buildStudentQuestions(exam, false, attempt.getAnswers());
                    return new ExamAttemptResponse(attempt, exam, questionDtos, remainingSeconds);
                } else {
                    // Expired - auto finalize
                    finalizeExpiredAttempt(attempt, exam);
                }
            }
        }

        // Create new attempt
        ExamAttempt newAttempt = new ExamAttempt(examId, student.getId(), exam.getDurationMinutes());
        ExamAttempt saved = examAttemptRepository.save(newAttempt);

        long remainingSeconds = Duration.between(Instant.now(), saved.getExpiresAt()).getSeconds();
        List<QuestionStudentDto> questionDtos = buildStudentQuestions(exam, false, Collections.emptyMap());

        return new ExamAttemptResponse(saved, exam, questionDtos, remainingSeconds);
    }

    public ExamAttemptResponse getAttemptById(String attemptId, User currentUser) {
        ExamAttempt attempt = examAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam attempt not found with id: " + attemptId));

        Exam exam = examRepository.findById(attempt.getExamId())
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found"));

        Course course = courseRepository.findById(exam.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        // Authorization check: student can only view their own attempt, faculty can view attempts in their course
        boolean isOwnerStudent = currentUser.getId().equals(attempt.getStudentId());
        boolean isCourseFacultyOrAdmin = currentUser.getRole() == Role.ADMIN ||
                (currentUser.getRole() == Role.FACULTY && course.getFacultyId().equals(currentUser.getId()));

        if (!isOwnerStudent && !isCourseFacultyOrAdmin) {
            throw new UnauthorizedException("You are not authorized to view this exam attempt.");
        }

        // Check if in progress but expired
        if ("IN_PROGRESS".equals(attempt.getStatus()) && Instant.now().isAfter(attempt.getExpiresAt())) {
            attempt = finalizeExpiredAttempt(attempt, exam);
        } else {
            attempt = normalizeCompletedAttempt(attempt, exam);
        }

        boolean showResult = !"IN_PROGRESS".equals(attempt.getStatus());
        long remainingSeconds = "IN_PROGRESS".equals(attempt.getStatus()) ?
                Duration.between(Instant.now(), attempt.getExpiresAt()).getSeconds() : 0;

        List<QuestionStudentDto> questionDtos = buildStudentQuestions(exam, showResult, attempt.getAnswers());
        return new ExamAttemptResponse(attempt, exam, questionDtos, remainingSeconds);
    }

    public ExamAttemptResponse submitExamAttempt(String attemptId, ExamSubmitRequest submitRequest, User student) {
        ExamAttempt attempt = examAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam attempt not found with id: " + attemptId));

        if (!attempt.getStudentId().equals(student.getId())) {
            throw new UnauthorizedException("You are not authorized to submit this exam attempt.");
        }

        if (!"IN_PROGRESS".equals(attempt.getStatus())) {
            throw new BadRequestException("This exam attempt has already been submitted or expired.");
        }

        Exam exam = examRepository.findById(attempt.getExamId())
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found"));

        // Check expiration (allow generous 30s grace period for network latency)
        if (Instant.now().isAfter(attempt.getExpiresAt().plusSeconds(30))) {
            finalizeExpiredAttempt(attempt, exam);
            throw new BadRequestException("The exam time has expired. Your answers were auto-submitted.");
        }

        Map<String, Integer> studentAnswers = submitRequest.getAnswers() != null ? submitRequest.getAnswers() : new HashMap<>();
        attempt.setAnswers(studentAnswers);
        attempt.setSubmittedAt(Instant.now());
        attempt.setStatus("SUBMITTED");

        // Server-side scoring
        int score = calculateScore(exam, studentAnswers);
        attempt.setScore(score);

        ExamAttempt saved = examAttemptRepository.save(attempt);

        // Auto-generate e-certificate if student passed (score >= 50%)
        int totalMarks = exam.getTotalMarks() > 0 ? exam.getTotalMarks() : 1;
        if ((score * 100 / totalMarks) >= 50) {
            try {
                certificateService.issueCertificateForAttempt(saved, exam, student);
            } catch (Exception e) {
                // Log and continue without blocking exam submission
                System.err.println("Warning: Certificate generation deferred: " + e.getMessage());
            }
        }

        List<QuestionStudentDto> questionDtos = buildStudentQuestions(exam, true, saved.getAnswers());
        return new ExamAttemptResponse(saved, exam, questionDtos, 0);
    }

    public List<ExamAttemptResponse> getMyResults(String studentId) {
        List<ExamAttempt> attempts = examAttemptRepository.findByStudentIdOrderByStartedAtDesc(studentId);

        return attempts.stream().map(att -> {
            Exam exam = examRepository.findById(att.getExamId()).orElse(null);
            if (exam == null) return null;
            att = normalizeCompletedAttempt(att, exam);
            boolean showResult = !"IN_PROGRESS".equals(att.getStatus());
            List<QuestionStudentDto> questionDtos = buildStudentQuestions(exam, showResult, att.getAnswers());
            return new ExamAttemptResponse(att, exam, questionDtos, 0);
        }).filter(Objects::nonNull).collect(Collectors.toList());
    }

    private ExamAttempt normalizeCompletedAttempt(ExamAttempt attempt, Exam exam) {
        if (attempt == null || "IN_PROGRESS".equals(attempt.getStatus())) {
            return attempt;
        }
        if (exam.getTotalMarks() > 0 && attempt.getScore() > exam.getTotalMarks()) {
            int correctedScore = calculateScore(exam, attempt.getAnswers());
            if (correctedScore != attempt.getScore()) {
                attempt.setScore(correctedScore);
                return examAttemptRepository.save(attempt);
            }
        }
        return attempt;
    }

    private int calculateScore(Exam exam, Map<String, Integer> answers) {
        int rawScore = 0;
        int rawTotalMarks = 0;
        if (exam.getQuestions() != null) {
            for (Question question : exam.getQuestions()) {
                int qMarks = question.getMarks() > 0 ? question.getMarks() : 1;
                rawTotalMarks += qMarks;
                Integer studentAnswer = answers != null ? answers.get(question.getId()) : null;
                if (studentAnswer != null && studentAnswer == question.getCorrectOptionIndex()) {
                    rawScore += qMarks;
                }
            }
        }
        if (exam.getTotalMarks() > 0 && rawTotalMarks > 0 && exam.getTotalMarks() != rawTotalMarks) {
            return (int) Math.round((rawScore * (double) exam.getTotalMarks()) / rawTotalMarks);
        }
        return rawScore;
    }

    private ExamAttempt finalizeExpiredAttempt(ExamAttempt attempt, Exam exam) {
        attempt.setStatus("EXPIRED");
        attempt.setSubmittedAt(attempt.getExpiresAt());
        int score = calculateScore(exam, attempt.getAnswers());
        attempt.setScore(score);
        return examAttemptRepository.save(attempt);
    }

    private List<QuestionStudentDto> buildStudentQuestions(Exam exam, boolean showResult, Map<String, Integer> answers) {
        List<QuestionStudentDto> list = new ArrayList<>();
        if (exam.getQuestions() == null) return list;

        for (Question q : exam.getQuestions()) {
            Integer selected = answers != null ? answers.get(q.getId()) : null;
            list.add(new QuestionStudentDto(q, showResult, selected));
        }
        return list;
    }
}
