package com.edulearn.config;

import com.edulearn.assignment.Assignment;
import com.edulearn.assignment.AssignmentRepository;
import com.edulearn.course.Course;
import com.edulearn.course.CourseRepository;
import com.edulearn.enrollment.Enrollment;
import com.edulearn.enrollment.EnrollmentRepository;
import com.edulearn.exam.Exam;
import com.edulearn.exam.ExamRepository;
import com.edulearn.exam.Question;
import com.edulearn.lesson.Lesson;
import com.edulearn.lesson.LessonRepository;
import com.edulearn.progress.Progress;
import com.edulearn.progress.ProgressRepository;
import com.edulearn.user.Role;
import com.edulearn.user.User;
import com.edulearn.user.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final LessonRepository lessonRepository;
    private final AssignmentRepository assignmentRepository;
    private final ExamRepository examRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final ProgressRepository progressRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
            UserRepository userRepository,
            CourseRepository courseRepository,
            LessonRepository lessonRepository,
            AssignmentRepository assignmentRepository,
            ExamRepository examRepository,
            EnrollmentRepository enrollmentRepository,
            ProgressRepository progressRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.lessonRepository = lessonRepository;
        this.assignmentRepository = assignmentRepository;
        this.examRepository = examRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.progressRepository = progressRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.countByRole(Role.ADMIN) == 0) {
            logger.info("Initializing EduLearn sample seed data...");

            // 1. Seed Users
            User admin = new User("System Administrator", "admin@edulearn.com", passwordEncoder.encode("Admin@123"), Role.ADMIN);
            User faculty = new User("Dr. Alan Turing", "faculty@edulearn.com", passwordEncoder.encode("Faculty@123"), Role.FACULTY);
            User student = new User("Abhay Jaraut", "student@edulearn.com", passwordEncoder.encode("Student@123"), Role.STUDENT);

            userRepository.saveAll(Arrays.asList(admin, faculty, student));
            logger.info("Created seed users: admin@edulearn.com, faculty@edulearn.com, student@edulearn.com");

            // 2. Seed Course 1
            Course fullstackCourse = new Course(
                    "Mastering Full-Stack Web Development",
                    "A complete guide to building production-grade web applications using React, Spring Boot, and MongoDB with modern best practices.",
                    "Computer Science",
                    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
                    faculty.getId(),
                    true
            );
            courseRepository.save(fullstackCourse);

            Lesson l1 = new Lesson(fullstackCourse.getId(), "Introduction to Full-Stack Architecture", "Overview of client-server separation, RESTful APIs, and cloud microservices.", "VIDEO", "https://www.youtube.com/embed/Sxxw3qtb3_g", 1);
            l1.setNotesUrl("https://docs.spring.io/spring-boot/documentation.html");
            Lesson l2 = new Lesson(fullstackCourse.getId(), "React Component Design & Hooks", "Deep dive into state management, useEffect lifecycle, and custom hooks.", "VIDEO", "https://www.youtube.com/embed/wIyHSOugGGw", 2);
            l2.setNotesUrl("https://react.dev/reference/react");
            Lesson l3 = new Lesson(fullstackCourse.getId(), "Spring Boot 3 & MongoDB Integration", "Building resilient REST APIs with Spring Data MongoDB repositories and indexing.", "VIDEO", "https://www.youtube.com/embed/-bt_y4Loofg", 3);
            l3.setNotesUrl("https://docs.spring.io/spring-data/mongodb/reference/mongodb.html");
            Lesson l4 = new Lesson(fullstackCourse.getId(), "Securing APIs with JWT & Spring Security", "Stateless authentication, BCrypt hashing, and role-based authorization filters.", "VIDEO", "https://www.youtube.com/embed/GcVtElYa17s", 4);
            l4.setNotesUrl("https://docs.spring.io/spring-security/reference/index.html");

            lessonRepository.saveAll(Arrays.asList(l1, l2, l3, l4));

            // Course 1 Assignment
            Assignment a1 = new Assignment(
                    fullstackCourse.getId(),
                    "Milestone 1: REST API Architecture & Data Modeling",
                    "Design a MongoDB schema and build three REST endpoints with input validation and unit tests.",
                    Instant.now().plus(7, ChronoUnit.DAYS),
                    100
            );
            assignmentRepository.save(a1);

            // Course 1 Exam
            Question q1 = new Question(
                    "Which HTTP status code is most appropriate when a newly created resource is returned?",
                    Arrays.asList("200 OK", "201 Created", "204 No Content", "202 Accepted"),
                    1,
                    25
            );
            Question q2 = new Question(
                    "What is the primary role of BCrypt in modern web applications?",
                    Arrays.asList("Data compression", "One-way cryptographic password hashing", "Symmetric token encryption", "Session serialization"),
                    1,
                    25
            );
            Question q3 = new Question(
                    "Which Spring Security class intercept each HTTP request to validate JWT Bearer tokens?",
                    Arrays.asList("OncePerRequestFilter", "AuthenticationManager", "CorsFilter", "SecurityFilterChain"),
                    0,
                    25
            );
            Question q4 = new Question(
                    "How does MongoDB ensure unique constraint enforcement across documents?",
                    Arrays.asList("Foreign key constraints", "Unique indexes on specified fields", "Automatic schema triggers", "Application-level locks"),
                    1,
                    25
            );

            Exam exam1 = new Exam(
                    fullstackCourse.getId(),
                    "Full-Stack Certification Exam",
                    "Assess your knowledge in modern full-stack development, security architecture, and database design.",
                    20,
                    100,
                    Arrays.asList(q1, q2, q3, q4),
                    true
            );
            examRepository.save(exam1);

            // 3. Seed Course 2
            Course dsaCourse = new Course(
                    "Data Structures & Algorithms in Java",
                    "Master foundational algorithms, trees, graphs, dynamic programming, and complexity analysis for technical interviews.",
                    "Algorithms",
                    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
                    faculty.getId(),
                    true
            );
            courseRepository.save(dsaCourse);

            Lesson dsa1 = new Lesson(dsaCourse.getId(), "Asymptotic Complexity & Big-O Notation", "Time and space complexity calculations with practical examples.", "ARTICLE", "https://en.wikipedia.org/wiki/Big_O_notation", 1);
            Lesson dsa2 = new Lesson(dsaCourse.getId(), "Binary Search Trees & Balancing", "Node insertion, deletion, and rotation principles.", "VIDEO", "https://www.youtube.com/embed/dQw4w9WgXcQ", 2);
            Lesson dsa3 = new Lesson(dsaCourse.getId(), "Dynamic Programming Strategies", "Memoization vs Tabulation with classic problems.", "PDF", "https://en.wikipedia.org/wiki/Dynamic_programming", 3);

            lessonRepository.saveAll(Arrays.asList(dsa1, dsa2, dsa3));

            // 4. Enroll Student in Course 1 with real progress
            Enrollment enrollment = new Enrollment(student.getId(), fullstackCourse.getId());
            enrollmentRepository.save(enrollment);

            Progress progress = new Progress(student.getId(), fullstackCourse.getId());
            progress.setCompletedLessonIds(new HashSet<>(Arrays.asList(l1.getId(), l2.getId())));
            progress.setCompletionPercentage(50.0);
            progressRepository.save(progress);

            logger.info("EduLearn seed data successfully initialized!");
        }
    }
}
