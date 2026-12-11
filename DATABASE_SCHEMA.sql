/* ================================================================
   EduLearn Database Schema
   Database : edu_learn
   Charset  : utf8mb4
   Collation: utf8mb4_unicode_ci
   ================================================================ */

SET FOREIGN_KEY_CHECKS = 0;

/* ================================================================
   USERS TABLE - User accounts and authentication
   ================================================================ */
CREATE TABLE IF NOT EXISTS users (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  name          VARCHAR(255)   NOT NULL,
  email         VARCHAR(255)   UNIQUE NOT NULL,
  password      VARCHAR(255)   NOT NULL,
  phone         VARCHAR(20),
  role          ENUM('user', 'instructor', 'admin') DEFAULT 'user',
  avatar        VARCHAR(255),
  bio           TEXT,
  is_active     BOOLEAN        DEFAULT 1,
  last_login_at TIMESTAMP      NULL,
  created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   COURSES TABLE - Course information
   ================================================================ */
CREATE TABLE IF NOT EXISTS courses (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  title         VARCHAR(255)   NOT NULL,
  description   LONGTEXT,
  category      VARCHAR(100),
  instructor_id INT,                          -- FK to users (instructor role)
  instructor    VARCHAR(255),                 -- display name fallback
  price         DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  discount_price DECIMAL(10,2) DEFAULT NULL,
  duration      VARCHAR(50),
  lessons       INT            DEFAULT 0,
  image_url     VARCHAR(255),
  badge         VARCHAR(50),
  level         ENUM('beginner','intermediate','advanced') DEFAULT 'beginner',
  language      VARCHAR(50)    DEFAULT 'English',
  status        ENUM('active','inactive','draft') DEFAULT 'draft',
  created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (instructor_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   COURSE TOPICS TABLE - Course modules / chapters
   ================================================================ */
CREATE TABLE IF NOT EXISTS course_topics (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  course_id   INT          NOT NULL,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  order_index INT          DEFAULT 0,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   LESSONS TABLE - Individual lessons / content
   ================================================================ */
CREATE TABLE IF NOT EXISTS lessons (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  topic_id    INT          NOT NULL,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  video_url   VARCHAR(255),
  content     LONGTEXT,
  order_index INT          DEFAULT 0,
  duration    INT          DEFAULT 0 COMMENT 'duration in seconds',
  is_free     BOOLEAN      DEFAULT 0,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (topic_id) REFERENCES course_topics(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   ENROLLMENTS TABLE - User course enrollments
   ================================================================ */
CREATE TABLE IF NOT EXISTS enrollments (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  user_id        INT          NOT NULL,
  course_id      INT          NOT NULL,
  status         ENUM('pending','active','completed','cancelled') DEFAULT 'pending',
  payment_status ENUM('pending','completed','failed','refunded')  DEFAULT 'pending',
  enrolled_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  completed_at   TIMESTAMP    NULL,
  UNIQUE KEY unique_enrollment (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   PAYMENTS TABLE - Payment transactions
   ================================================================ */
CREATE TABLE IF NOT EXISTS payments (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  enrollment_id  INT            NOT NULL,
  user_id        INT            NOT NULL,
  course_id      INT            NOT NULL,
  amount         DECIMAL(10,2)  NOT NULL,
  gst            DECIMAL(10,2)  DEFAULT 0.00,
  total_amount   DECIMAL(10,2)  NOT NULL,
  currency       VARCHAR(10)    DEFAULT 'INR',
  payment_method VARCHAR(50),
  status         ENUM('initiated','success','failed','refunded') DEFAULT 'initiated',
  transaction_id VARCHAR(255),
  gateway        VARCHAR(50)    COMMENT 'e.g. razorpay, stripe',
  gateway_order_id  VARCHAR(255),
  gateway_payment_id VARCHAR(255),
  verified_at    TIMESTAMP      NULL,
  created_at     TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (enrollment_id) REFERENCES enrollments(id),
  FOREIGN KEY (user_id)       REFERENCES users(id),
  FOREIGN KEY (course_id)     REFERENCES courses(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   COUPONS TABLE - Discount coupons
   ================================================================ */
CREATE TABLE IF NOT EXISTS coupons (
  id              INT PRIMARY KEY AUTO_INCREMENT,
  code            VARCHAR(50)    UNIQUE NOT NULL,
  description     VARCHAR(255),
  discount_type   ENUM('percentage','fixed') DEFAULT 'percentage',
  discount_value  DECIMAL(10,2)  NOT NULL,
  min_order_value DECIMAL(10,2)  DEFAULT 0.00,
  max_uses        INT            DEFAULT NULL COMMENT 'NULL = unlimited',
  used_count      INT            DEFAULT 0,
  valid_from      TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  valid_until     TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_active       BOOLEAN        DEFAULT 1,
  created_at      TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   COUPON USAGES TABLE - Track per-user coupon use
   ================================================================ */
CREATE TABLE IF NOT EXISTS coupon_usages (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  coupon_id   INT NOT NULL,
  user_id     INT NOT NULL,
  payment_id  INT NOT NULL,
  used_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_coupon_user (coupon_id, user_id),
  FOREIGN KEY (coupon_id)  REFERENCES coupons(id)  ON DELETE CASCADE,
  FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
  FOREIGN KEY (payment_id) REFERENCES payments(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   USER PROGRESS TABLE - Overall course progress tracking
   ================================================================ */
CREATE TABLE IF NOT EXISTS user_progress (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  user_id      INT       NOT NULL,
  course_id    INT       NOT NULL,
  progress     TINYINT   DEFAULT 0 COMMENT 'percentage 0-100',
  completed    BOOLEAN   DEFAULT 0,
  completed_at TIMESTAMP NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_progress (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   LESSON PROGRESS TABLE - Per-lesson completion tracking
   ================================================================ */
CREATE TABLE IF NOT EXISTS lesson_progress (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  user_id      INT       NOT NULL,
  lesson_id    INT       NOT NULL,
  watch_time   INT       DEFAULT 0 COMMENT 'seconds watched',
  completed    BOOLEAN   DEFAULT 0,
  completed_at TIMESTAMP NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_lesson_progress (user_id, lesson_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)    ON DELETE CASCADE,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)  ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   QUIZZES TABLE - Quiz / assessment definitions
   ================================================================ */
CREATE TABLE IF NOT EXISTS quizzes (
  id              INT PRIMARY KEY AUTO_INCREMENT,
  course_id       INT          NOT NULL,
  topic_id        INT          DEFAULT NULL,
  title           VARCHAR(255) NOT NULL,
  description     TEXT,
  total_questions INT          DEFAULT 0,
  time_limit      INT          DEFAULT NULL COMMENT 'seconds; NULL = no limit',
  passing_score   INT          DEFAULT 70   COMMENT 'percentage',
  max_attempts    INT          DEFAULT NULL COMMENT 'NULL = unlimited',
  randomize       BOOLEAN      DEFAULT 0,
  status          ENUM('active','inactive','draft') DEFAULT 'active',
  created_at      TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id)       ON DELETE CASCADE,
  FOREIGN KEY (topic_id)  REFERENCES course_topics(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   QUIZ QUESTIONS TABLE
   ================================================================ */
CREATE TABLE IF NOT EXISTS quiz_questions (
  id              INT PRIMARY KEY AUTO_INCREMENT,
  quiz_id         INT          NOT NULL,
  question_text   LONGTEXT     NOT NULL,
  question_type   ENUM('multiple_choice','true_false','short_answer','essay') DEFAULT 'multiple_choice',
  options         JSON,
  correct_answer  VARCHAR(255),
  explanation     TEXT,
  marks           INT          DEFAULT 1,
  image_url       VARCHAR(255),
  order_index     INT          DEFAULT 0,
  created_at      TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   QUIZ RESULTS TABLE - User quiz attempts
   ================================================================ */
CREATE TABLE IF NOT EXISTS quiz_results (
  id               INT PRIMARY KEY AUTO_INCREMENT,
  user_id          INT       NOT NULL,
  quiz_id          INT       NOT NULL,
  course_id        INT       NOT NULL,
  attempt_number   INT       DEFAULT 1,
  score            INT       DEFAULT 0,
  total_questions  INT       DEFAULT 0,
  correct_answers  INT       DEFAULT 0,
  time_spent       INT       DEFAULT 0 COMMENT 'seconds',
  tab_switches     INT       DEFAULT 0,
  answers          JSON      COMMENT 'snapshot of submitted answers',
  passed           BOOLEAN   DEFAULT 0,
  submitted_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (quiz_id)   REFERENCES quizzes(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   ASSIGNMENTS TABLE - Course assignments submissions
   ================================================================ */
CREATE TABLE IF NOT EXISTS assignments (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  user_id      INT          NOT NULL,
  course_id    INT          NOT NULL,
  topic_id     INT          DEFAULT NULL,
  title        VARCHAR(255),
  file_url     VARCHAR(255) NOT NULL,
  file_name    VARCHAR(255),
  file_size    INT          DEFAULT NULL COMMENT 'bytes',
  status       ENUM('submitted','under_review','graded','returned') DEFAULT 'submitted',
  grade        INT          DEFAULT NULL,
  max_grade    INT          DEFAULT 100,
  feedback     TEXT,
  submitted_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  graded_at    TIMESTAMP    NULL,
  UNIQUE KEY unique_assignment (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)        ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id)      ON DELETE CASCADE,
  FOREIGN KEY (topic_id)  REFERENCES course_topics(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   CERTIFICATES TABLE - Issued certificates
   ================================================================ */
CREATE TABLE IF NOT EXISTS certificates (
  id                 INT PRIMARY KEY AUTO_INCREMENT,
  user_id            INT          NOT NULL,
  course_id          INT          NOT NULL,
  certificate_number VARCHAR(255) UNIQUE NOT NULL,
  template           VARCHAR(100) DEFAULT 'default',
  issued_at          TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  expires_at         TIMESTAMP    NULL,
  UNIQUE KEY unique_certificate (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   COURSE REVIEWS TABLE - Star ratings and reviews
   ================================================================ */
CREATE TABLE IF NOT EXISTS course_reviews (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  user_id     INT       NOT NULL,
  course_id   INT       NOT NULL,
  rating      TINYINT   NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review_text TEXT,
  is_visible  BOOLEAN   DEFAULT 1,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_review (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   WISHLIST TABLE - Saved / wishlist courses
   ================================================================ */
CREATE TABLE IF NOT EXISTS wishlists (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  user_id     INT       NOT NULL,
  course_id   INT       NOT NULL,
  added_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_wishlist (user_id, course_id),
  FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   NOTIFICATIONS TABLE - In-app notifications
   ================================================================ */
CREATE TABLE IF NOT EXISTS notifications (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  user_id     INT          NOT NULL,
  type        VARCHAR(50)  NOT NULL COMMENT 'e.g. enrollment, payment, quiz, certificate',
  title       VARCHAR(255) NOT NULL,
  message     TEXT,
  link        VARCHAR(255) DEFAULT NULL,
  is_read     BOOLEAN      DEFAULT 0,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   DISCUSSION FORUMS TABLE - Course Q&A / discussions
   ================================================================ */
CREATE TABLE IF NOT EXISTS discussions (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  course_id   INT          NOT NULL,
  user_id     INT          NOT NULL,
  parent_id   INT          DEFAULT NULL COMMENT 'NULL = top-level post; set = reply',
  title       VARCHAR(255) DEFAULT NULL,
  body        TEXT         NOT NULL,
  is_pinned   BOOLEAN      DEFAULT 0,
  is_resolved BOOLEAN      DEFAULT 0,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id)     ON DELETE CASCADE,
  FOREIGN KEY (user_id)   REFERENCES users(id)       ON DELETE CASCADE,
  FOREIGN KEY (parent_id) REFERENCES discussions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   AUDIT LOGS TABLE - Immutable activity log
   ================================================================ */
CREATE TABLE IF NOT EXISTS audit_logs (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id     INT          DEFAULT NULL,
  action      VARCHAR(100) NOT NULL COMMENT 'e.g. USER_LOGIN, ENROLLMENT_CREATED',
  entity      VARCHAR(100) DEFAULT NULL COMMENT 'e.g. users, courses',
  entity_id   INT          DEFAULT NULL,
  meta        JSON         DEFAULT NULL COMMENT 'extra contextual data',
  ip_address  VARCHAR(45)  DEFAULT NULL,
  user_agent  TEXT         DEFAULT NULL,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/* ================================================================
   INDEXES for Performance Optimization
   ================================================================ */

-- users
CREATE INDEX idx_user_email        ON users(email);
CREATE INDEX idx_user_role         ON users(role);

-- courses
CREATE INDEX idx_course_status     ON courses(status);
CREATE INDEX idx_course_category   ON courses(category);
CREATE INDEX idx_course_instructor ON courses(instructor_id);
CREATE INDEX idx_course_level      ON courses(level);

-- enrollments
CREATE INDEX idx_enrollment_user    ON enrollments(user_id);
CREATE INDEX idx_enrollment_course  ON enrollments(course_id);
CREATE INDEX idx_enrollment_payment ON enrollments(payment_status);
CREATE INDEX idx_enrollment_status  ON enrollments(status);

-- payments
CREATE INDEX idx_payment_user        ON payments(user_id);
CREATE INDEX idx_payment_status      ON payments(status);
CREATE INDEX idx_payment_transaction ON payments(transaction_id);

-- progress
CREATE INDEX idx_progress_user      ON user_progress(user_id);
CREATE INDEX idx_progress_course    ON user_progress(course_id);
CREATE INDEX idx_progress_completed ON user_progress(completed);

-- lesson_progress
CREATE INDEX idx_lesson_progress_user      ON lesson_progress(user_id);
CREATE INDEX idx_lesson_progress_completed ON lesson_progress(completed);

-- quizzes & results
CREATE INDEX idx_quiz_results_user   ON quiz_results(user_id);
CREATE INDEX idx_quiz_results_quiz   ON quiz_results(quiz_id);
CREATE INDEX idx_quiz_results_passed ON quiz_results(passed);

-- assignments
CREATE INDEX idx_assignment_user   ON assignments(user_id);
CREATE INDEX idx_assignment_course ON assignments(course_id);

-- certificates
CREATE INDEX idx_certificate_user   ON certificates(user_id);
CREATE INDEX idx_certificate_number ON certificates(certificate_number);

-- reviews
CREATE INDEX idx_review_course  ON course_reviews(course_id);
CREATE INDEX idx_review_rating  ON course_reviews(rating);

-- notifications
CREATE INDEX idx_notification_user    ON notifications(user_id);
CREATE INDEX idx_notification_is_read ON notifications(is_read);

-- discussions
CREATE INDEX idx_discussion_course ON discussions(course_id);
CREATE INDEX idx_discussion_parent ON discussions(parent_id);

-- audit_logs
CREATE INDEX idx_audit_user   ON audit_logs(user_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_entity ON audit_logs(entity, entity_id);

SET FOREIGN_KEY_CHECKS = 1;
