
package com.example.hostel.service;

import com.example.hostel.dto.HostelStudentDTO;
import com.example.hostel.entity.HostelStudent;
import com.example.hostel.exception.ResourceNotFoundException;
import com.example.hostel.repository.HostelRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class HostelServiceImpl implements HostelService {

    private final HostelRepository repository;

    public HostelServiceImpl(HostelRepository repository) {
        this.repository = repository;
    }

    @Override
    public HostelStudentDTO addStudent(HostelStudentDTO dto) {
        HostelStudent student = new HostelStudent();
        copyToEntity(dto, student);
        return toDTO(repository.save(student));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getAllStudents() {
        return repository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public HostelStudentDTO getStudentById(Integer id) {
        return toDTO(findStudent(id));
    }

    @Override
    public HostelStudentDTO updateStudent(
            Integer id, HostelStudentDTO dto) {

        HostelStudent student = findStudent(id);
        copyToEntity(dto, student);

        return toDTO(repository.save(student));
    }

    @Override
    public void deleteStudent(Integer id) {
        repository.delete(findStudent(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getPendingFeeStudents() {
        return repository.findByPendingFeesGreaterThan(BigDecimal.ZERO)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getStudentsByRoom(String roomNo) {
        return repository.findByRoomNumber(roomNo)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getAdmissionsBetween(
            LocalDate start, LocalDate end) {

        if (start.isAfter(end)) {
            throw new IllegalArgumentException(
                    "Start date must be before or equal to end date"
            );
        }

        return repository.findByAdmissionDateBetween(start, end)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    private HostelStudent findStudent(Integer id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Student not found with ID: " + id
                        )
                );
    }

    private void copyToEntity(
            HostelStudentDTO dto,
            HostelStudent student) {

        if (dto.getFeesPaid().compareTo(dto.getTotalFees()) > 0) {
            throw new IllegalArgumentException(
                    "Fees paid cannot be greater than total fees"
            );
        }

        student.setStudentName(dto.getStudentName().trim());
        student.setRoomNumber(dto.getRoomNumber().trim().toUpperCase());
        student.setAdmissionDate(dto.getAdmissionDate());
        student.setTotalFees(dto.getTotalFees());
        student.setFeesPaid(dto.getFeesPaid());

        // Automatic pending fees calculation
        student.setPendingFees(
                dto.getTotalFees().subtract(dto.getFeesPaid())
        );
    }

    private HostelStudentDTO toDTO(HostelStudent student) {

        HostelStudentDTO dto = new HostelStudentDTO();

        dto.setStudentId(student.getStudentId());
        dto.setStudentName(student.getStudentName());
        dto.setRoomNumber(student.getRoomNumber());
        dto.setAdmissionDate(student.getAdmissionDate());
        dto.setTotalFees(student.getTotalFees());
        dto.setFeesPaid(student.getFeesPaid());
        dto.setPendingFees(student.getPendingFees());

        return dto;
    }
}
