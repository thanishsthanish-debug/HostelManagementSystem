# Hostel Management System — Mini Project

**Student:** THANISH S  
**USN:** 4AL24CS210  
**Stack:** Java 17, Spring Boot 3.3.5, Spring Data JPA, MySQL, HTML5, Bootstrap 5, Vanilla JavaScript.

## 1. Requirements
- JDK 17 or later
- Eclipse IDE (Enterprise Java and Web Developers) with Maven support
- MySQL Server 8.x
- Internet connection when first downloading Maven dependencies and Bootstrap CDN files

## 2. Create the MySQL database
Open MySQL Workbench or MySQL command line and run:

```sql
CREATE DATABASE hosteldb;
```

## 3. Configure database password
Open `src/main/resources/application.properties` and replace:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

with your actual MySQL root password. Keep the username as `root` if that is your MySQL username. If you use a different MySQL username, change it too.

## 4. Import into Eclipse
1. Extract `HostelManagementSystem.zip`.
2. Open Eclipse.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `HostelManagementSystem` folder.
5. Ensure `pom.xml` is selected and click **Finish**.
6. Wait for Maven dependencies to download.
7. If Eclipse shows a Java version error, right-click project → **Maven → Update Project**, and ensure the project JRE is JDK 17 or later.

## 5. Run the application
1. Make sure MySQL Server is running.
2. Right-click `HostelManagementApplication.java`.
3. Select **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).
4. Wait until the console shows that Tomcat has started on port 8080.
5. Open: http://localhost:8080/

Hibernate creates/updates the `HostelStudents` table automatically because `spring.jpa.hibernate.ddl-auto=update` is configured.

## 6. Features
- Add, list, view by ID, update and delete hostel students.
- Student-name suggestions from names already saved in the database; new names can also be typed.
- Automatic pending-fee calculation: `PendingFees = TotalFees - FeesPaid`.
- Pending-fees report.
- Room-number report.
- Admission date-range report.
- Search by student ID, student name or room number.
- Client-side and server-side validation and readable JSON error responses.

## 7. REST API endpoints

Base path: `/api/v1/hostel-students`

| Operation | Method | URL | Success status |
|---|---|---|---|
| Add student | POST | `/api/v1/hostel-students` | 201 |
| List students | GET | `/api/v1/hostel-students` | 200 |
| Get student by ID | GET | `/api/v1/hostel-students/{id}` | 200 |
| Update student | PUT | `/api/v1/hostel-students/{id}` | 200 |
| Delete student | DELETE | `/api/v1/hostel-students/{id}` | 204 |
| Pending-fees report | GET | `/api/v1/hostel-students/reports/pending-fees` | 200 |
| Room report | GET | `/api/v1/hostel-students/reports/room?roomNo=A-101` | 200 |
| Admission report | GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | 200 |

### Sample POST / PUT JSON
```json
{
  "studentName": "Ananya Rao",
  "roomNumber": "A-101",
  "admissionDate": "2026-06-01",
  "totalFees": 50000.00,
  "feesPaid": 30000.00
}
```
`pendingFees` is calculated by the service layer; do not send it from the frontend.

## 8. Four-layer architecture
1. **Presentation layer:** `HostelController` exposes REST endpoints.
2. **Business logic layer:** `HostelService` and `HostelServiceImpl` validate fee rules and calculate pending fees.
3. **Persistence layer:** `HostelRepository` extends `JpaRepository` and contains derived query methods.
4. **Database layer:** MySQL `HostelStudents` table.

## 9. Database fields
- `StudentID` — auto-increment primary key
- `StudentName` — VARCHAR(100), NOT NULL
- `RoomNumber` — VARCHAR(10), NOT NULL
- `AdmissionDate` — DATE, NOT NULL
- `TotalFees` — DECIMAL(10,2), NOT NULL (included because the required pending-fee calculation needs it)
- `FeesPaid` — DECIMAL(10,2), NOT NULL
- `PendingFees` — DECIMAL(10,2), NOT NULL

## 10. Important notes
- The project uses a real MySQL database, not hardcoded mock data.
- Bootstrap is loaded from its official CDN; internet is required for Bootstrap styling.
- If port 8080 is already in use, stop the other application using it or change `server.port` in `application.properties`.
- If MySQL connection fails, verify that MySQL is running and that the username/password are correct.
