
package com.example.hostel.service;

import com.example.hostel.dto.HostelStudentDTO;
import java.time.LocalDate;
import java.util.List;

public interface HostelService {

    HostelStudentDTO addStudent(HostelStudentDTO dto);

    List<HostelStudentDTO> getAllStudents();

    HostelStudentDTO getStudentById(Integer id);

    HostelStudentDTO updateStudent(Integer id, HostelStudentDTO dto);

    void deleteStudent(Integer id);

    List<HostelStudentDTO> getPendingFeeStudents();

    List<HostelStudentDTO> getStudentsByRoom(String roomNo);

    List<HostelStudentDTO> getAdmissionsBetween(
            LocalDate start,
            LocalDate end
    );
}
