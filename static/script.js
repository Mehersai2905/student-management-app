// ---- ADD STUDENT ----
const form = document.getElementById("studentForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get values
    const student = {
      name: document.getElementById("name").value,
      roll: document.getElementById("roll").value,
      branch: document.getElementById("branch").value,
      year: document.getElementById("year").value
    };

    // Get old list from localStorage
    const students = JSON.parse(localStorage.getItem("students")) || [];

    // Add new one
    students.push(student);

    // Save back
    localStorage.setItem("students", JSON.stringify(students));

    // Success message
    document.getElementById("message").innerText = "✅ Student Added!";
    form.reset();
  });
}

// ---- DISPLAY STUDENTS ----
const list = document.getElementById("studentList");
if (list) {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  students.forEach((s, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${s.name}</td>
      <td>${s.roll}</td>
      <td>${s.branch}</td>
      <td>${s.year}</td>
      <td><button onclick="deleteStudent(${index})">Delete</button></td>
    `;
    list.appendChild(row);
  });
}

// ---- DELETE STUDENT ----
function deleteStudent(i) {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  students.splice(i, 1);
  localStorage.setItem("students", JSON.stringify(students));
  window.location.reload(); // refresh page
}

// ---- DISPLAY & FILTER STUDENTS ----
const List = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");

if (list) {
  // Load students from localStorage
  let students = JSON.parse(localStorage.getItem("students")) || [];

  // Function to show table rows
  function displayStudents(filtered = students) {
    list.innerHTML = "";
    filtered.forEach((s, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.branch}</td>
        <td>${s.year}</td>
        <td><button onclick="deleteStudent(${index})">Delete</button></td>
      `;
      list.appendChild(row);
    });
  }

  // Initial display
  displayStudents();

  // Filter when typing in search bar
  if (searchInput) {
    searchInput.addEventListener("keyup", (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = students.filter(
        s =>
          s.name.toLowerCase().includes(term) ||
          s.roll.toLowerCase().includes(term)
      );
      displayStudents(filtered);
    });
  }
}




