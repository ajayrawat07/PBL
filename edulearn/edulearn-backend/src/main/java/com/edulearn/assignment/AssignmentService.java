package com.edulearn.assignment;

import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.enrollment.EnrollmentRepository;
import com.edulearn.exception.BadRequestException;
import com.edulearn.exception.ResourceNotFoundException;
import com.edulearn.exception.UnauthorizedException;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final SubmissionRepository submissionRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    public AssignmentService(
            AssignmentRepository assignmentRepository,
            SubmissionRepository submissionRepository,
            CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository,
            UserRepository userRepository) {
        this.assignmentRepository = assignmentRepository;
        this.submissionRepository = submissionRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
    }

    public List<AssignmentResponse> getAssignmentsByCourse(String courseId, String studentId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        List<Assignment> assignments = assignmentRepository.findByCourseId(courseId);

        return assignments.stream().map(a -> {
            boolean submitted = false;
            SubmissionResponse submissionResp = null;

            if (studentId != null) {
                Optional<AssignmentSubmission> subOpt = submissionRepository.findByAssignmentIdAndStudentId(a.getId(), studentId);
                if (subOpt.isPresent()) {
                    submitted = true;
                    AssignmentSubmission s = subOpt.get();
                    submissionResp = toSubmissionResponse(s, a);
                }
            }

            return new AssignmentResponse(a, course.getTitle(), submitted, submissionResp);
        }).collect(Collectors.toList());
    }

    public AssignmentResponse createAssignment(String courseId, AssignmentRequest request, User currentUser) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to create assignments for this course.");
        }

        Assignment assignment = new Assignment(
                courseId,
                request.getTitle().trim(),
                request.getDescription().trim(),
                request.getDueDate(),
                request.getMaxMarks()
        );

        Assignment saved = assignmentRepository.save(assignment);
        return new AssignmentResponse(saved, course.getTitle(), false, null);
    }

    public SubmissionResponse submitAssignment(String assignmentId, SubmissionRequest request, String studentId) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found with id: " + assignmentId));

        // Validate course enrollment
        if (!enrollmentRepository.existsByStudentIdAndCourseId(studentId, assignment.getCourseId())) {
            throw new UnauthorizedException("You must be enrolled in the course to submit assignments.");
        }

        // Validate submission deadline
        if (assignment.getDueDate() != null && Instant.now().isAfter(assignment.getDueDate())) {
            throw new BadRequestException("The submission deadline for this assignment has passed.");
        }

        if ((request.getTextAnswer() == null || request.getTextAnswer().isBlank()) &&
                (request.getFileUrl() == null || request.getFileUrl().isBlank())) {
            throw new BadRequestException("Please provide a text answer or file attachment URL.");
        }

        // Check if student already submitted - update or create
        AssignmentSubmission submission = submissionRepository
                .findByAssignmentIdAndStudentId(assignmentId, studentId)
                .orElseGet(() -> new AssignmentSubmission(assignmentId, studentId, request.getTextAnswer(), request.getFileUrl()));

        submission.setTextAnswer(request.getTextAnswer());
        submission.setFileUrl(request.getFileUrl());
        submission.setSubmittedAt(Instant.now());
        submission.setStatus("PENDING");

        AssignmentSubmission saved = submissionRepository.save(submission);
        return toSubmissionResponse(saved, assignment);
    }

    public List<SubmissionResponse> getSubmissionsByAssignment(String assignmentId, User currentUser) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found with id: " + assignmentId));

        Course course = courseRepository.findById(assignment.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to view all submissions for this assignment.");
        }

        List<AssignmentSubmission> submissions = submissionRepository.findByAssignmentId(assignmentId);
        return submissions.stream()
                .map(sub -> toSubmissionResponse(sub, assignment))
                .collect(Collectors.toList());
    }

    public List<SubmissionResponse> getMySubmissions(String studentId) {
        List<AssignmentSubmission> submissions = submissionRepository.findByStudentId(studentId);
        return submissions.stream().map(sub -> {
            Assignment assignment = assignmentRepository.findById(sub.getAssignmentId()).orElse(null);
            return toSubmissionResponse(sub, assignment);
        }).collect(Collectors.toList());
    }

    public SubmissionResponse gradeSubmission(String submissionId, GradeRequest gradeRequest, User currentUser) {
        AssignmentSubmission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new ResourceNotFoundException("Submission not found with id: " + submissionId));

        Assignment assignment = assignmentRepository.findById(submission.getAssignmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        Course course = courseRepository.findById(assignment.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if (currentUser.getRole() != Role.ADMIN && !course.getFacultyId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You are not authorized to grade submissions for this course.");
        }

        if (gradeRequest.getMarks() > assignment.getMaxMarks()) {
            throw new BadRequestException("Marks cannot exceed maximum marks of " + assignment.getMaxMarks());
        }

        submission.setMarks(gradeRequest.getMarks());
        submission.setFeedback(gradeRequest.getFeedback());
        submission.setStatus("GRADED");

        AssignmentSubmission saved = submissionRepository.save(submission);
        return toSubmissionResponse(saved, assignment);
    }

    private SubmissionResponse toSubmissionResponse(AssignmentSubmission sub, Assignment assignment) {
        String assignmentTitle = assignment != null ? assignment.getTitle() : "Assignment";
        int maxMarks = assignment != null ? assignment.getMaxMarks() : 100;

        User student = userRepository.findById(sub.getStudentId()).orElse(null);
        String studentName = student != null ? student.getName() : "Student";
        String studentEmail = student != null ? student.getEmail() : "";

        return new SubmissionResponse(sub, assignmentTitle, maxMarks, studentName, studentEmail);
    }
}
