# 🏨 Hostel Management System

A Web-Based Hostel Management Application developed using **Java, Spring Boot, Spring Data JPA and MySQL** to simplify hostel administration, student record management, room details and fee tracking.

---

## 🌐 Live Project Demo

**Live Application:**  
https://hostelmanagementsystem-production-8f4dd298.up.railway.app/

**GitHub Repository:**  
https://github.com/thanishsthanish-debug/HostelManagementSystem

The application is deployed on Railway and can be accessed through the live application link.

---
## 📸 Project Screenshots

### 1. Dashboard
<img width="1852" height="938" alt="dashboard" src="https://github.com/user-attachments/assets/82abcdbe-0391-4633-b57c-af2f95d1297e" />


### 2. Student Registration
<img width="1850" height="889" alt="add student details" src="https://github.com/user-attachments/assets/d80b20be-514a-471c-8252-afa55f2c74f7" />


### 3. Update Student Record
<img width="1837" height="758" alt="update record" src="https://github.com/user-attachments/assets/f1bdbe53-4a13-42ef-bf09-de7b9706f238" />


### 4. All Students Report
<img width="1842" height="645" alt="all student report" src="https://github.com/user-attachments/assets/eda49dbb-2583-4398-bcfd-0c0eb7e7d09e" />


### 5. Pending Fees Report
<img width="1851" height="507" alt="pending fees report" src="https://github.com/user-attachments/assets/1518d60c-eb54-47c6-99a5-057bac399e34" />


### 6. Room Number Report
<img width="1847" height="414" alt="report by room number" src="https://github.com/user-attachments/assets/b7c800ff-a228-4023-9c95-dc4b6b725b1e" />


### 7. Admission Date Range Report
<img width="1834" height="597" alt="admission date range report" src="https://github.com/user-attachments/assets/2c599ec5-a8b2-404a-85eb-03d8bbba29ae" />
............................................................................................................................................................................



## REST API Endpoints

**Base URL:** `/api/v1/hostel-students`

| Sl. No. | HTTP Method | API Endpoint | Description |
|:---:|:---:|---|---|
| 1 | POST | `/api/v1/hostel-students` | Add a new student |
| 2 | GET | `/api/v1/hostel-students` | Retrieve all students |
| 3 | GET | `/api/v1/hostel-students/{id}` | Retrieve student by ID |
| 4 | PUT | `/api/v1/hostel-students/{id}` | Update student details |
| 5 | DELETE | `/api/v1/hostel-students/{id}` | Delete student by ID |
| 6 | GET | `/api/v1/hostel-students/reports/pending-fees` | Retrieve students with pending fees |
| 7 | GET | `/api/v1/hostel-students/reports/room?roomNo={roomNo}` | Retrieve students by room number |
| 8 | GET | `/api/v1/hostel-students/reports/admissions?start={start}&end={end}` | Retrieve students within an admission date range |




...........................................................................................................................................................................

## 📌 1. Project Overview

The Hostel Management System is a web-based application designed to make hostel administration easier and more efficient.

In traditional hostel management, maintaining student records, room allocation details and fee payment information manually can be time-consuming and difficult.

This project provides a digital solution where hostel administrators can manage student information, maintain room records, track fee payments and generate reports through a centralized application.

The system reduces paperwork, improves data accuracy and makes hostel record management more organized.

This project was developed as an academic mini-project to gain practical experience in Java application development, Spring Boot, REST APIs and database management.

---

## 🎯 2. Project Objectives

- To develop a digital hostel management system.
- To simplify student registration and record management.
- To maintain student and room information.
- To manage hostel fee payment records.
- To calculate and track pending fees.
- To provide search functionality for student records.
- To generate different hostel management reports.
- To reduce manual paperwork and improve efficiency.

---

## ✨ 3. Features and Functionalities

### 3.1 Dashboard
- Displays the hostel management dashboard.
- Shows important student and fee-related information.
- Provides easy navigation to different sections.

### 3.2 Student Registration
- Add new student information.
- Enter student name and room details.
- Maintain admission date.
- Record fee payment information.

### 3.3 Student Records
- View registered student details.
- Display student information in an organized format.
- Search students using available search options.
- Update existing student records.
- Delete student records.

### 3.4 Room Management
- Maintain room number information.
- View student records based on room numbers.
- Search students using room details.

### 3.5 Fee Management
- Maintain student fee payment details.
- Record the amount paid by students.
- Calculate pending fees.
- Identify students who have outstanding payments.

### 3.6 Reports

The application provides different reports to make hostel administration easier.

**All Students Report**
- Displays student records.

**Pending Fees Report**
- Displays students with pending fee amounts.

**Room Report**
- Displays student details based on room numbers.

**Admission Date Range Report**
- Displays students admitted within a selected date range.

### 3.7 Data Validation
- Validates student information.
- Prevents negative fee values.
- Validates room number formats.
- Maintains accurate database records.

---

## 🛠️ 4. Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot 3.3.5 | Application development |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| MySQL | Database management |
| REST API | Client-server communication |
| HTML5 | Webpage structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive user interface |
| JavaScript | Frontend functionality |
| Maven | Dependency management |
| Eclipse IDE | Development environment |
| Postman | API testing |
| Git & GitHub | Version control |
| Railway | Application deployment |

---

## 🏗️ 5. System Architecture

The application follows a layered architecture to organize the different components of the system.

### Architecture Layers

**1. Controller Layer**
- Handles incoming HTTP requests.
- Defines API endpoints.
- Sends responses to the client.

**2. Service Layer**
- Contains the business logic.
- Processes application operations.
- Handles fee calculations and other operations.

**3. Repository Layer**
- Communicates with the database.
- Performs CRUD operations using Spring Data JPA.

**4. Entity Layer**
- Represents database tables as Java classes.
- Defines student information and database fields.

**5. Database Layer**
- Stores student information.
- Maintains room and fee details.

### Application Flow

```text
          USER / CLIENT
                |
                |
          HTTP REQUEST
                |
                |
       CONTROLLER LAYER
                |
                |
         SERVICE LAYER
                |
                |
       REPOSITORY LAYER
                |
                |
         MYSQL DATABASE
                |
                |
         DATA RESPONSE
                |
                |
         USER / CLIENT
```

---

## 🗄️ 6. Database Design

**Database Name:** `hosteldb`

**Main Table:** `HostelStudents`

### Table Structure

| Column Name | Data Type | Description |
|---|---|---|
| StudentID | INT | Unique student identification number |
| StudentName | VARCHAR(100) | Name of the student |
| RoomNumber | VARCHAR(10) | Allocated room number |
| AdmissionDate | DATE | Date of admission |
| FeesPaid | DECIMAL(10,2) | Amount of fees paid |
| PendingFees | DECIMAL(10,2) | Remaining fee amount |

### Fee Calculation

The system calculates the pending fee amount using the following formula:

```text
Pending Fees = Total Fees - Fees Paid
```

This helps the administrator identify students who have not completed their fee payments.

---

## ⚙️ 7. Software Requirements

The following software and tools are required to run the project locally:

- Java Development Kit (JDK 21)
- Eclipse IDE
- MySQL Server
- Maven
- Postman
- Web Browser
- Git

---

## 🚀 8. How to Run the Project Locally

### Step 1: Clone the Repository

Open the terminal and execute:

```bash
git clone https://github.com/thanishsthanish-debug/HostelManagementSystem.git
```

### Step 2: Open the Project

- Open Eclipse IDE.
- Import the downloaded project as an existing Maven project.
- Wait for Maven dependencies to download.

### Step 3: Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE hosteldb;
```

### Step 4: Configure Database Connection

Open the `application.properties` file and configure your MySQL database username and password.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hosteldb
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace `YOUR_PASSWORD` with your actual MySQL password.

### Step 5: Run the Application

- Locate the main Spring Boot application class.
- Right-click the file.
- Select **Run As → Spring Boot App**.
- Wait until the application starts successfully.

### Step 6: Access the Application

Open your browser and access the application using the configured local server address and port.

---

## ☁️ 9. Deployment

The Hostel Management System is deployed using **Railway**, a cloud application hosting platform.

### Deployment Details

| Component | Details |
|---|---|
| Hosting Platform | Railway |
| Application | Hostel Management System |
| Deployment Type | Cloud Deployment |
| Source Code | GitHub |
| Application Access | Public Live URL |

**Live Application:**  
https://hostelmanagementsystem-production-8f4dd298.up.railway.app/

Cloud deployment allows users to access the application without running it directly on their local computers.

---

## 📚 10. Concepts Learned

Through this project, I gained practical knowledge of:

- Java programming.
- Object-Oriented Programming (OOP).
- Spring Boot application development.
- REST API development.
- CRUD operations.
- Spring Data JPA.
- Hibernate ORM.
- MySQL database connectivity.
- Entity and Repository implementation.
- Input validation.
- Database management.
- Maven dependency management.
- Git and GitHub.
- Cloud deployment using Railway.

---

## 🔮 11. Future Enhancements

The project can be further improved by implementing:

- Secure administrator and student login.
- Online fee payment integration.
- Room availability tracking.
- Automated fee payment reminders.
- PDF report generation.
- Student profile management.
- Improved dashboard analytics.
- Role-based access control.

---

## 👨‍💻 12. Developer Information

**Developed By:** Thanish S.

**GitHub:**  
https://github.com/thanishsthanish-debug

**Project Repository:**  
https://github.com/thanishsthanish-debug/HostelManagementSystem

---


## 🎓 13. Conclusion

The Hostel Management System provides a simple and organized way to manage hostel activities digitally.

It helps administrators maintain student records, manage room information, track fee payments and generate useful reports.

By developing this project, I gained practical experience in Java, Spring Boot, REST API development, database connectivity and cloud deployment.

This project helped me understand how different software technologies work together to develop a real-world web application.
