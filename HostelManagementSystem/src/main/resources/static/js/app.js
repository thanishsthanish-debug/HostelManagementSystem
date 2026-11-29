
const API = "/api/v1/hostel-students";

let students = [];

const $ = (id) => document.getElementById(id);

const form = $("studentForm");
const studentId = $("studentId");
const existingStudent = $("existingStudent");
const studentName = $("studentName");
const newStudentDiv = $("newStudentDiv");

const roomNumber = $("roomNumber");
const newRoomNumber = $("newRoomNumber");
const newRoomDiv = $("newRoomDiv");

const admissionDate = $("admissionDate");
const totalFees = $("totalFees");
const feesPaid = $("feesPaid");
const pendingFees = $("pendingFees");


// Escape text before displaying database values in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// Show success or error message
function showMessage(message, type = "success") {
    $("message").innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show">
            ${escapeHTML(message)}
            <button type="button" class="btn-close"
                    data-bs-dismiss="alert"></button>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// API request function
async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();
    let data = null;

    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        let message = "Something went wrong.";

        if (data && typeof data === "object") {
            message = Object.values(data).join(", ");
        } else if (data) {
            message = data;
        }

        throw new Error(message);
    }

    return data;
}


// Load students from MySQL through the backend
async function loadStudents() {

    try {
        students = await apiRequest(API);

        renderStudents(students);
        updateDashboard();
        populateStudentDropdown();
        populateRoomDropdown();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}


// Student dropdown
function populateStudentDropdown() {

    const selectedValue = existingStudent.value;

    existingStudent.innerHTML = `
        <option value="">Select Student</option>
        ${students.map(student => `
            <option value="${student.studentId}">
                ${escapeHTML(student.studentName)}
            </option>
        `).join("")}
        <option value="__new__">+ Add New Student</option>
    `;

    if (selectedValue &&
        existingStudent.querySelector(
            `option[value="${selectedValue}"]`
        )) {
        existingStudent.value = selectedValue;
    }
}


// Room dropdown
function populateRoomDropdown() {

    const rooms = [...new Set(
        students.map(student => student.roomNumber)
    )];

    const selectedRoom = roomNumber.value;
    const reportSelectedRoom = $("reportRoom").value;

    roomNumber.innerHTML = `
        <option value="">Select Room</option>
        ${rooms.map(room => `
            <option value="${escapeHTML(room)}">
                ${escapeHTML(room)}
            </option>
        `).join("")}
        <option value="__new__">+ Add New Room</option>
    `;

    $("reportRoom").innerHTML = `
        <option value="">Select Room</option>
        ${rooms.map(room => `
            <option value="${escapeHTML(room)}">
                ${escapeHTML(room)}
            </option>
        `).join("")}
    `;

    if (selectedRoom &&
        roomNumber.querySelector(`option[value="${selectedRoom}"]`)) {
        roomNumber.value = selectedRoom;
    }

    if (reportSelectedRoom &&
        $("reportRoom").querySelector(
            `option[value="${reportSelectedRoom}"]`
        )) {
        $("reportRoom").value = reportSelectedRoom;
    }
}


// Select existing student or add new student
existingStudent.addEventListener("change", async function () {

    const selected = this.value;

    if (selected === "__new__") {

        studentId.value = "";
        newStudentDiv.classList.remove("d-none");
        studentName.required = true;

        studentName.value = "";
        admissionDate.value = "";
        totalFees.value = "";
        feesPaid.value = "";
        pendingFees.value = "";

        roomNumber.value = "";
        newRoomDiv.classList.add("d-none");
        newRoomNumber.value = "";

        $("saveButton").textContent = "Save Student";
        return;
    }

    newStudentDiv.classList.add("d-none");
    studentName.required = false;
    studentName.value = "";

    if (!selected) {
        clearForm();
        return;
    }

    try {
        const student = await apiRequest(`${API}/${selected}`);
        fillForm(student);
    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Add new room
roomNumber.addEventListener("change", function () {

    if (this.value === "__new__") {
        newRoomDiv.classList.remove("d-none");
        newRoomNumber.required = true;
        newRoomNumber.value = "";
    } else {
        newRoomDiv.classList.add("d-none");
        newRoomNumber.required = false;
        newRoomNumber.value = "";
    }
});


// Automatic pending fee calculation
function calculatePendingFees() {

    const total = Number(totalFees.value);
    const paid = Number(feesPaid.value);

    if (totalFees.value === "" || feesPaid.value === "") {
        pendingFees.value = "";
        return;
    }

    pendingFees.value = (total - paid).toFixed(2);
}

totalFees.addEventListener("input", calculatePendingFees);
feesPaid.addEventListener("input", calculatePendingFees);


// Fill form for editing
function fillForm(student) {

    studentId.value = student.studentId;

    existingStudent.value = String(student.studentId);
    newStudentDiv.classList.add("d-none");
    studentName.required = false;

    roomNumber.value = student.roomNumber;

    newRoomDiv.classList.add("d-none");
    newRoomNumber.value = "";

    admissionDate.value = student.admissionDate;
    totalFees.value = student.totalFees;
    feesPaid.value = student.feesPaid;
    pendingFees.value = student.pendingFees;

    $("saveButton").textContent = "Update Student";

    $("studentForm").scrollIntoView({
        behavior: "smooth"
    });
}


// Clear form
function clearForm() {

    form.reset();

    studentId.value = "";
    studentName.value = "";
    newRoomNumber.value = "";

    newStudentDiv.classList.add("d-none");
    newRoomDiv.classList.add("d-none");

    studentName.required = false;
    newRoomNumber.required = false;

    pendingFees.value = "";

    $("saveButton").textContent = "Save Student";
}


// Clear button
$("clearButton").addEventListener("click", clearForm);


// Save or update student
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    let name = "";
    let room = "";

    if (existingStudent.value === "__new__") {
        name = studentName.value.trim();
    } else if (studentId.value) {
        name = students.find(
            s => s.studentId === Number(studentId.value)
        )?.studentName || "";
    }

    if (!name) {
        showMessage("Please select a student or enter a new student name.", "danger");
        return;
    }

    if (roomNumber.value === "__new__") {
        room = newRoomNumber.value.trim();
    } else {
        room = roomNumber.value;
    }

    if (!room) {
        showMessage("Please select or enter a room number.", "danger");
        return;
    }

    const total = Number(totalFees.value);
    const paid = Number(feesPaid.value);

    if (total < 0 || paid < 0) {
        showMessage("Fees cannot be negative.", "danger");
        return;
    }

    if (paid > total) {
        showMessage("Fees Paid cannot be greater than Total Fees.", "danger");
        return;
    }

    const data = {
        studentName: name,
        roomNumber: room,
        admissionDate: admissionDate.value,
        totalFees: total,
        feesPaid: paid,
        pendingFees: total - paid
    };

    try {

        const id = studentId.value;

        if (id) {
            await apiRequest(`${API}/${id}`, {
                method: "PUT",
                body: JSON.stringify(data)
            });

            showMessage("Student updated successfully.");

        } else {
            await apiRequest(API, {
                method: "POST",
                body: JSON.stringify(data)
            });

            showMessage("Student added successfully.");
        }

        clearForm();
        await loadStudents();

    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Display students in table
function renderStudents(list) {

    const table = $("studentTable");

    if (!list.length) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">
                    No student records found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = list.map(student => `
        <tr>
            <td>${student.studentId}</td>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.roomNumber)}</td>
            <td>${escapeHTML(student.admissionDate)}</td>
            <td>${Number(student.totalFees).toFixed(2)}</td>
            <td>${Number(student.feesPaid).toFixed(2)}</td>
            <td>${Number(student.pendingFees).toFixed(2)}</td>

            <td>
                <button class="btn btn-sm btn-warning"
                        onclick="editStudent(${student.studentId})">
                    Edit
                </button>

                <button class="btn btn-sm btn-danger"
                        onclick="deleteStudent(${student.studentId})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


// Edit student
async function editStudent(id) {

    try {
        const student = await apiRequest(`${API}/${id}`);
        fillForm(student);
    } catch (error) {
        showMessage(error.message, "danger");
    }
}


// Delete student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        await apiRequest(`${API}/${id}`, {
            method: "DELETE"
        });

        showMessage("Student deleted successfully.");
        await loadStudents();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}


// Dashboard
function updateDashboard() {

    $("totalStudents").textContent = students.length;

    const paid = students.reduce(
        (sum, student) => sum + Number(student.feesPaid), 0
    );

    const pending = students.reduce(
        (sum, student) => sum + Number(student.pendingFees), 0
    );

    $("totalPaid").textContent = paid.toFixed(2);
    $("totalPending").textContent = pending.toFixed(2);
}


// Search
$("searchInput").addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>
        String(student.studentId).includes(value) ||
        student.studentName.toLowerCase().includes(value) ||
        student.roomNumber.toLowerCase().includes(value)
    );

    renderStudents(filtered);
});


// Create report table
function createReportTable(list) {

    if (!list.length) {
        return "<p>No records found.</p>";
    }

    return `
        <div class="table-responsive report-table">
            <table class="table table-bordered table-striped">
                <thead class="table-primary">
                    <tr>
                        <th>Student ID</th>
                        <th>Student Name</th>
                        <th>Room</th>
                        <th>Total Fees</th>
                        <th>Fees Paid</th>
                        <th>Pending Fees</th>
                    </tr>
                </thead>

                <tbody>
                    ${list.map(s => `
                        <tr>
                            <td>${s.studentId}</td>
                            <td>${escapeHTML(s.studentName)}</td>
                            <td>${escapeHTML(s.roomNumber)}</td>
                            <td>${Number(s.totalFees).toFixed(2)}</td>
                            <td>${Number(s.feesPaid).toFixed(2)}</td>
                            <td>${Number(s.pendingFees).toFixed(2)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}


// All students report
$("allStudents").addEventListener("click", async function () {

    try {
        const data = await apiRequest(API);
        $("allStudentsReport").innerHTML = createReportTable(data);
    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Pending fees report
$("pendingStudents").addEventListener("click", async function () {

    try {
        const data = await apiRequest(
            `${API}/reports/pending-fees`
        );

        $("pendingReport").innerHTML = createReportTable(data);

    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Room report
$("roomReport").addEventListener("click", async function () {

    const room = $("reportRoom").value;

    if (!room) {
        showMessage("Please select a room.", "warning");
        return;
    }

    try {
        const data = await apiRequest(
            `${API}/reports/room?roomNo=${encodeURIComponent(room)}`
        );

        $("roomReportResult").innerHTML = createReportTable(data);

    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Admission date range report
$("admissionReport").addEventListener("click", async function () {

    const start = $("startDate").value;
    const end = $("endDate").value;

    if (!start || !end) {
        showMessage("Please select both admission dates.", "warning");
        return;
    }

    if (start > end) {
        showMessage("Start date must be before or equal to end date.", "danger");
        return;
    }

    try {
        const data = await apiRequest(
            `${API}/reports/admissions?start=${start}&end=${end}`
        );

        $("admissionReportResult").innerHTML =
            createReportTable(data);

    } catch (error) {
        showMessage(error.message, "danger");
    }
});


// Load records when website opens
document.addEventListener("DOMContentLoaded", loadStudents);
