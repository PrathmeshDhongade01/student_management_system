/* =========================================
   Student Management System - Logic
   ========================================= */

const STORAGE_KEY = "sms_students";

let students = [];
let editingId = null;
let deleteTargetId = null;

// ---------- DOM References ----------
const studentForm = document.getElementById("studentForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const nameInput = document.getElementById("name");
const rollNoInput = document.getElementById("rollNo");
const courseInput = document.getElementById("course");
const yearInput = document.getElementById("year");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const studentIdInput = document.getElementById("studentId");

const tableBody = document.getElementById("studentTableBody");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const filterCourse = document.getElementById("filterCourse");

const totalStudentsEl = document.getElementById("totalStudents");
const totalCoursesEl = document.getElementById("totalCourses");
const avgYearEl = document.getElementById("avgYear");

const confirmModal = document.getElementById("confirmModal");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");

// ---------- Storage Helpers ----------
function loadStudents() {
  const data = localStorage.getItem(STORAGE_KEY);
  students = data ? JSON.parse(data) : [];
}

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// ---------- Render ----------
function render() {
  const query = searchInput.value.trim().toLowerCase();
  const courseFilter = filterCourse.value;

  const filtered = students.filter((s) => {
    const matchesQuery =
      s.name.toLowerCase().includes(query) ||
      s.rollNo.toLowerCase().includes(query);
    const matchesCourse = !courseFilter || s.course === courseFilter;
    return matchesQuery && matchesCourse;
  });

  tableBody.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.style.display = "block";
    emptyState.textContent =
      students.length === 0
        ? "No students added yet. Use the form above to add your first record."
        : "No records match your search or filter.";
  } else {
    emptyState.style.display = "none";
    filtered.forEach((s) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${escapeHtml(s.rollNo)}</td>
        <td>${escapeHtml(s.name)}</td>
        <td>${escapeHtml(s.course)}</td>
        <td>${escapeHtml(s.year)}</td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.phone)}</td>
        <td>
          <button class="btn-small btn-edit" data-id="${s.id}" data-action="edit">Edit</button>
          <button class="btn-small btn-delete" data-id="${s.id}" data-action="delete">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  updateStats();
}

function updateStats() {
  totalStudentsEl.textContent = students.length;

  const courseSet = new Set(students.map((s) => s.course));
  totalCoursesEl.textContent = courseSet.size;

  if (students.length === 0) {
    avgYearEl.textContent = "-";
  } else {
    const counts = {};
    students.forEach((s) => {
      counts[s.year] = (counts[s.year] || 0) + 1;
    });
    const mostCommon = Object.keys(counts).reduce((a, b) =>
      counts[a] >= counts[b] ? a : b
    );
    avgYearEl.textContent = mostCommon;
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---------- Form Handling ----------
studentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const studentData = {
    name: nameInput.value.trim(),
    rollNo: rollNoInput.value.trim(),
    course: courseInput.value,
    year: yearInput.value,
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
  };

  if (editingId) {
    // Update existing student
    const index = students.findIndex((s) => s.id === editingId);
    if (index !== -1) {
      students[index] = { ...students[index], ...studentData };
    }
    exitEditMode();
  } else {
    // Check for duplicate roll number
    const duplicate = students.some(
      (s) => s.rollNo.toLowerCase() === studentData.rollNo.toLowerCase()
    );
    if (duplicate) {
      alert("A student with this Roll No. already exists.");
      return;
    }
    studentData.id = Date.now().toString();
    students.push(studentData);
  }

  saveStudents();
  render();
  studentForm.reset();
});

cancelEditBtn.addEventListener("click", () => {
  exitEditMode();
  studentForm.reset();
});

function enterEditMode(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  editingId = id;
  studentIdInput.value = id;
  nameInput.value = student.name;
  rollNoInput.value = student.rollNo;
  courseInput.value = student.course;
  yearInput.value = student.year;
  emailInput.value = student.email;
  phoneInput.value = student.phone;

  formTitle.textContent = "Edit Student";
  submitBtn.textContent = "Save Changes";
  cancelEditBtn.style.display = "inline-block";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exitEditMode() {
  editingId = null;
  studentIdInput.value = "";
  formTitle.textContent = "Add New Student";
  submitBtn.textContent = "Add Student";
  cancelEditBtn.style.display = "none";
}

// ---------- Table Actions (Edit / Delete) ----------
tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = btn.getAttribute("data-id");
  const action = btn.getAttribute("data-action");

  if (action === "edit") {
    enterEditMode(id);
  } else if (action === "delete") {
    deleteTargetId = id;
    confirmModal.classList.add("active");
  }
});

confirmDeleteBtn.addEventListener("click", () => {
  if (deleteTargetId) {
    students = students.filter((s) => s.id !== deleteTargetId);
    saveStudents();
    render();
    if (editingId === deleteTargetId) {
      exitEditMode();
      studentForm.reset();
    }
  }
  closeModal();
});

cancelDeleteBtn.addEventListener("click", closeModal);

function closeModal() {
  deleteTargetId = null;
  confirmModal.classList.remove("active");
}

// ---------- Search / Filter ----------
searchInput.addEventListener("input", render);
filterCourse.addEventListener("change", render);

// ---------- Init ----------
loadStudents();
render();
