const API = "/api/v1/hostel-students";

let students = [];

const $ = (id) => document.getElementById(id);

const form = $("studentForm");
const studentId = $("studentId");
const existingStudent = $("existingStudent");
const studentName = $("studentName");
const newStudentDiv = $("newStudentDiv");

const roomNumber = $("roomNumber");

const admissionDate = $("admissionDate");
const totalFees = $("totalFees");
const feesPaid = $("feesPaid");
const pendingFees = $("pendingFees");


// ==========================================
// STUDENT NAME VALIDATION
// Allow only uppercase and lowercase letters
// ==========================================

studentName.addEventListener("keydown", function(event) {

    const allowedKeys = [
        "Backspace",
        "Delete",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Tab",
        "Home",
        "End"
    ];

    if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        allowedKeys.includes(event.key)
    ) {
        return;
    }

    if (
        event.key.length === 1 &&
        !/^[A-Za-z ]$/.test(event.key)
    ) {
        event.preventDefault();
    }
});


// Remove invalid characters immediately,
// including pasted characters.

studentName.addEventListener("input", function() {

    const cursorPosition = this.selectionStart;

    this.value = this.value
        .replace(/[^A-Za-z ]/g, "")
        .replace(/\s{2,}/g, " ");

    const newPosition = Math.min(
        cursorPosition,
        this.value.length
    );

    this.setSelectionRange(newPosition, newPosition);
});


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);
}


// ==========================================
// SUCCESS AND ERROR MESSAGE
// ==========================================

function showMessage(message, type = "success") {

    $("message").innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show">

            ${escapeHTML(message)}

            <button type="button"
                    class="btn-close"
                    data-bs-dismiss="alert">
            </button>

        </div>
    `;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// API REQUEST FUNCTION
// ==========================================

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


// ==========================================
// LOAD STUDENTS
// ==========================================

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


// ==========================================
// STUDENT DROPDOWN
// ==========================================

function populateStudentDropdown() {

    const selectedValue = existingStudent.value;

    existingStudent.innerHTML = `

        <option value="">Select Student</option>

        ${students.map(student => `

            <option value="${student.studentId}">
                ${escapeHTML(student.studentName)}
            </option>

        `).join("")}

        <option value="__new__">
            + Add New Student
        </option>

    `;

    if (
        selectedValue &&
        existingStudent.querySelector(
            `option[value="${selectedValue}"]`
        )
    ) {
        existingStudent.value = selectedValue;
    }
}


// ==========================================
// ROOM NUMBER DROPDOWN
// No manual room number entry
// ==========================================

function populateRoomDropdown() {

    // Add your actual hostel room numbers here.
    const defaultRooms = [

        "A101",
        "A102",
        "A103",
        "A104",

        "B101",
        "B102",
        "B103",
        "B104"

    ];

    // Include existing database room numbers too.
    const existingRooms = students.map(
        student => student.roomNumber
    );

    const rooms = [
        ...new Set([...defaultRooms, ...existingRooms])
    ].filter(Boolean).sort();

    const selectedRoom = roomNumber.value;

    const reportSelectedRoom = $("reportRoom").value;


    // Student form dropdown

    roomNumber.innerHTML = `

        <option value="">Select Room Number</option>

        ${rooms.map(room => `

            <option value="${escapeHTML(room)}">
                ${escapeHTML(room)}
            </option>

        `).join("")}

    `;


    // Report dropdown

    $("reportRoom").innerHTML = `

        <option value="">Select Room</option>

        ${rooms.map(room => `

            <option value="${escapeHTML(room)}">
                ${escapeHTML(room)}
            </option>

        `).join("")}

    `;


    if (rooms.includes(selectedRoom)) {
        roomNumber.value = selectedRoom;
    }

    if (rooms.includes(reportSelectedRoom)) {
        $("reportRoom").value = reportSelectedRoom;
    }
}


// ==========================================
// SELECT EXISTING OR ADD NEW STUDENT
// ==========================================

existingStudent.addEventListener("change", async function() {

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

        const student = await apiRequest(
            `${API}/${selected}`
        );

        fillForm(student);

    } catch (error) {

        showMessage(error.message, "danger");
    }
});


// ==========================================
// AUTOMATIC PENDING FEE CALCULATION
// ==========================================

function calculatePendingFees() {

    const total = Number(totalFees.value);

    const paid = Number(feesPaid.value);

    if (
        totalFees.value === "" ||
        feesPaid.value === ""
    ) {

        pendingFees.value = "";

        return;
    }

    pendingFees.value = (total - paid).toFixed(2);
}

totalFees.addEventListener(
    "input",
    calculatePendingFees
);

feesPaid.addEventListener(
    "input",
    calculatePendingFees
);


// ==========================================
// FILL FORM FOR EDITING
// ==========================================

function fillForm(student) {

    studentId.value = student.studentId;

    existingStudent.value = String(student.studentId);

    newStudentDiv.classList.add("d-none");

    studentName.required = false;

    roomNumber.value = student.roomNumber;

    admissionDate.value = student.admissionDate;

    totalFees.value = student.totalFees;

    feesPaid.value = student.feesPaid;

    pendingFees.value = student.pendingFees;

    $("saveButton").textContent = "Update Student";

    $("studentForm").scrollIntoView({

        behavior: "smooth"

    });
}


// ==========================================
// CLEAR FORM
// ==========================================

function clearForm() {

    form.reset();

    studentId.value = "";

    studentName.value = "";

    newStudentDiv.classList.add("d-none");

    studentName.required = false;

    pendingFees.value = "";

    $("saveButton").textContent = "Save Student";
}


// Clear button

$("clearButton").addEventListener(
    "click",
    clearForm
);


// ==========================================
// SAVE OR UPDATE STUDENT
// ==========================================

form.addEventListener("submit", async function(event) {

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


    // Student name required

    if (!name) {

        showMessage(
            "Please select a student or enter a new student name.",
            "danger"
        );

        return;
    }


    // Student name validation

    if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(name)) {

        showMessage(
            "Student name must contain only alphabets and spaces.",
            "danger"
        );

        return;
    }


    // Room number must be selected

    room = roomNumber.value;

    if (!room) {

        showMessage(
            "Please select a room number from the dropdown.",
            "danger"
        );

        return;
    }


    const total = Number(totalFees.value);

    const paid = Number(feesPaid.value);


    if (total < 0 || paid < 0) {

        showMessage(
            "Fees cannot be negative.",
            "danger"
        );

        return;
    }


    if (paid > total) {

        showMessage(
            "Fees Paid cannot be greater than Total Fees.",
            "danger"
        );

        return;
    }


    // Student data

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


        // Update student

        if (id) {

            await apiRequest(`${API}/${id}`, {

                method: "PUT",

                body: JSON.stringify(data)

            });

            showMessage(
                "Student updated successfully."
            );

        }

        // Add student

        else {

            await apiRequest(API, {

                method: "POST",

                body: JSON.stringify(data)

            });

            showMessage(
                "Student added successfully."
            );
        }


        clearForm();

        await loadStudents();


    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }

});


// ==========================================
// DISPLAY STUDENTS IN TABLE
// ==========================================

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


// ==========================================
// EDIT STUDENT
// ==========================================

async function editStudent(id) {

    try {

        const student = await apiRequest(
            `${API}/${id}`
        );

        fillForm(student);

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
}


// ==========================================
// DELETE STUDENT
// ==========================================

async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {

        return;
    }

    try {

        await apiRequest(`${API}/${id}`, {

            method: "DELETE"

        });

        showMessage(
            "Student deleted successfully."
        );

        await loadStudents();

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
}


// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {

    $("totalStudents").textContent = students.length;


    const paid = students.reduce(

        (sum, student) =>
            sum + Number(student.feesPaid),

        0

    );


    const pending = students.reduce(

        (sum, student) =>
            sum + Number(student.pendingFees),

        0

    );


    $("totalPaid").textContent = paid.toFixed(2);

    $("totalPending").textContent = pending.toFixed(2);
}


// ==========================================
// SEARCH STUDENTS
// ==========================================

$("searchInput").addEventListener("input", function() {

    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>

        String(student.studentId).includes(value) ||

        student.studentName.toLowerCase().includes(value) ||

        student.roomNumber.toLowerCase().includes(value)

    );

    renderStudents(filtered);
});


// ==========================================
// CREATE REPORT TABLE
// ==========================================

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


// ==========================================
// ALL STUDENTS REPORT
// ==========================================

$("allStudents").addEventListener("click", async function() {

    try {

        const data = await apiRequest(API);

        $("allStudentsReport").innerHTML =
            createReportTable(data);

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
});


// ==========================================
// PENDING FEES REPORT
// ==========================================

$("pendingStudents").addEventListener("click", async function() {

    try {

        const data = await apiRequest(
            `${API}/reports/pending-fees`
        );

        $("pendingReport").innerHTML =
            createReportTable(data);

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
});


// ==========================================
// ROOM NUMBER REPORT
// ==========================================

$("roomReport").addEventListener("click", async function() {

    const room = $("reportRoom").value;

    if (!room) {

        showMessage(
            "Please select a room.",
            "warning"
        );

        return;
    }

    try {

        const params = new URLSearchParams({

            roomNo: room

        });

        const data = await apiRequest(

            `${API}/reports/room?${params.toString()}`

        );

        $("roomReportResult").innerHTML =
            createReportTable(data);

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
});


// ==========================================
// ADMISSION DATE RANGE REPORT
// ==========================================

$("admissionReport").addEventListener("click", async function() {

    const start = $("startDate").value;

    const end = $("endDate").value;


    if (!start || !end) {

        showMessage(
            "Please select both admission dates.",
            "warning"
        );

        return;
    }


    if (start > end) {

        showMessage(
            "Start date must be before or equal to end date.",
            "danger"
        );

        return;
    }


    try {

        const params = new URLSearchParams({

            start: start,

            end: end

        });

        const data = await apiRequest(

            `${API}/reports/admissions?${params.toString()}`

        );


        $("admissionReportResult").innerHTML =
            createReportTable(data);

    } catch (error) {

        showMessage(
            error.message,
            "danger"
        );
    }
});


// ==========================================
// LOAD RECORDS WHEN WEBSITE OPENS
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    loadStudents
);