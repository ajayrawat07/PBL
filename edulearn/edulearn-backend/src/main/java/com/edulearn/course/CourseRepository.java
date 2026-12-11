package com.edulearn.course;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends MongoRepository<Course, String> {
    List<Course> findByPublishedTrue();
    List<Course> findByFacultyId(String facultyId);
    List<Course> findByPublishedTrueAndCategory(String category);
    List<Course> findByPublishedTrueAndTitleContainingIgnoreCase(String title);
    List<Course> findByPublishedTrueAndCategoryAndTitleContainingIgnoreCase(String category, String title);
    long countByPublished(boolean published);
    long countByFacultyId(String facultyId);
}
