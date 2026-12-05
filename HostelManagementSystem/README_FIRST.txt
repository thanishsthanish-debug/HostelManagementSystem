HOSTEL MANAGEMENT SYSTEM
Student project: Hostel Management System
Technology: Java 21, Spring Boot 3.5.7, Spring Data JPA, MySQL 8, HTML, CSS, JavaScript, Bootstrap Icons, Swagger UI.

IMPORT INTO ECLIPSE
1. Extract this ZIP.
2. Eclipse > File > Import > Maven > Existing Maven Projects.
3. Select the extracted HostelManagementSystem folder and Finish.
4. Open src/main/resources/application.properties.
5. Replace CHANGE_ME_TO_YOUR_MYSQL_PASSWORD with your own MySQL root password.
6. Save, right-click project > Maven > Update Project.
7. Confirm MySQL80 service is running.
8. Run HostelManagementSystemApplication.java as Java Application.
9. Open http://localhost:8080/ for the dashboard.
10. Open http://localhost:8080/swagger-ui/index.html for API documentation.

DATABASE
Database: hosteldb (created automatically by the JDBC URL).
Table: HostelStudents (created/updated by Hibernate).
The SQL script is also provided in database/HostelStudents.sql.

IMPORTANT FEE CALCULATION
The project specification lists StudentID, StudentName, RoomNumber, AdmissionDate, FeesPaid and PendingFees. It also explains that PendingFees may be calculated as TotalFees - FeesPaid. Therefore TotalFees is included as an additional input/database field so that the balance can be calculated correctly.
PendingFees = TotalFees - FeesPaid.
FeesPaid cannot be greater than TotalFees. Both fee values must be non-negative.

ROOM NUMBER
Room number accepts letters, digits, slash and hyphen (examples: A-101, B/12, 204).

API ENDPOINTS
POST   /api/v1/hostel-students
GET    /api/v1/hostel-students
GET    /api/v1/hostel-students/{id}
PUT    /api/v1/hostel-students/{id}
DELETE /api/v1/hostel-students/{id}
GET    /api/v1/hostel-students/reports/pending-fees
GET    /api/v1/hostel-students/reports/room?roomNo=A-101
GET    /api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31

Expected status codes: POST 201, GET 200, PUT 200, DELETE 204.
Date format: yyyy-MM-dd.
If port 8080 is already in use, stop the other application or change server.port.
