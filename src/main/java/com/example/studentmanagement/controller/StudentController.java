package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.service.StudentService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Get all students

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // Get student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }


    // Add a new student

    @PostMapping
    public ResponseEntity<Student>addStudent(@Valid @RequestBody Student student){
        Student savedStudent=studentService.saveStudent(student);
        return new ResponseEntity<>(savedStudent,HttpStatus.CREATED);
    }



    // Update student
    @PutMapping("/{id}")
    public ResponseEntity<Student>updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody Student student){

        Student updatedStudent=studentService.updateStudent(id,student);

        return ResponseEntity.ok(updatedStudent);
    }


    // Delete student
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {

        studentService.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }
}

