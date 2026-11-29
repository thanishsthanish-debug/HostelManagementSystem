
package com.example.hostel.controller;

import com.example.hostel.dto.HostelStudentDTO;
import com.example.hostel.service.HostelService;

import jakarta.validation.Valid;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hostel-students")
public class HostelController {

    private final HostelService service;

    public HostelController(HostelService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<HostelStudentDTO> addStudent(
            @Valid @RequestBody HostelStudentDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.addStudent(dto));
    }

    @GetMapping
    public ResponseEntity<List<HostelStudentDTO>> getAllStudents() {
        return ResponseEntity.ok(service.getAllStudents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<HostelStudentDTO> getStudentById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(service.getStudentById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HostelStudentDTO> updateStudent(
            @PathVariable Integer id,
            @Valid @RequestBody HostelStudentDTO dto) {

        return ResponseEntity.ok(service.updateStudent(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Integer id) {

        service.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/pending-fees")
    public ResponseEntity<List<HostelStudentDTO>> pendingFees() {
        return ResponseEntity.ok(service.getPendingFeeStudents());
    }

    @GetMapping("/reports/room")
    public ResponseEntity<List<HostelStudentDTO>> byRoom(
            @RequestParam String roomNo) {

        return ResponseEntity.ok(service.getStudentsByRoom(roomNo));
    }

    @GetMapping("/reports/admissions")
    public ResponseEntity<List<HostelStudentDTO>> admissions(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate start,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate end) {

        return ResponseEntity.ok(
                service.getAdmissionsBetween(start, end)
        );
    }
}
