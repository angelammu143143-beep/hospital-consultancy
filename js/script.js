// MediCare Consultancy — site interactions

// ---------- Doctor data ----------
const doctors = [
  { name: "Dr. Anil Rao", dept: "Cardiologist", deptLabel: "Cardiology", exp: "14 yrs experience" },
  { name: "Dr. Sneha Iyer", dept: "Cardiologist", deptLabel: "Cardiology", exp: "9 yrs experience" },
  { name: "Dr. Vikram Shah", dept: "Orthopedic", deptLabel: "Orthopedics", exp: "18 yrs experience" },
  { name: "Dr. Priya Nair", dept: "Orthopedic", deptLabel: "Orthopedics", exp: "11 yrs experience" },
  { name: "Dr. Kavya Reddy", dept: "Dermatologist", deptLabel: "Dermatology", exp: "7 yrs experience" },
  { name: "Dr. Arjun Mehta", dept: "Dermatologist", deptLabel: "Dermatology", exp: "10 yrs experience" },
  { name: "Dr. Fatima Sheikh", dept: "Pediatrician", deptLabel: "Pediatrics", exp: "13 yrs experience" },
  { name: "Dr. Rohan Das", dept: "Pediatrician", deptLabel: "Pediatrics", exp: "8 yrs experience" },
  { name: "Dr. Meera Pillai", dept: "Neurologist", deptLabel: "Neurology", exp: "16 yrs experience" },
  { name: "Dr. Suresh Kumar", dept: "Neurologist", deptLabel: "Neurology", exp: "12 yrs experience" },
  { name: "Dr. Lakshmi Menon", dept: "General Physician", deptLabel: "General Medicine", exp: "20 yrs experience" },
  { name: "Dr. Karan Malhotra", dept: "General Physician", deptLabel: "General Medicine", exp: "6 yrs experience" },
];

// ---------- Homepage: Symptom Matcher ----------
const matchBtn = document.getElementById("match-btn");
if (matchBtn) {
  matchBtn.addEventListener("click", () => {
    const select = document.getElementById("symptom-select");
    const result = document.getElementById("match-result");
    const value = select.value;

    if (!value) {
      result.textContent = "Please select a symptom first.";
      result.style.color = "#cf7c26";
      return;
    }

    result.textContent = `Recommended: ${value} — see available doctors on the Doctors page.`;
    result.style.color = "#0a4f4f";
  });
}

// ---------- Doctors page: render + filter ----------
const doctorGrid = document.getElementById("doctor-grid");
if (doctorGrid) {
  function renderDoctors(filter) {
    doctorGrid.innerHTML = "";
    const filtered = filter === "all" ? doctors : doctors.filter((d) => d.dept === filter);

    filtered.forEach((doc) => {
      const initials = doc.name
        .split(" ")
        .filter((w) => w !== "Dr.")
        .map((w) => w[0])
        .join("");

      const card = document.createElement("div");
      card.className = "doctor-card";
      card.innerHTML = `
        <div class="doctor-avatar">${initials}</div>
        <h4>${doc.name}</h4>
        <p class="doctor-dept">${doc.deptLabel}</p>
        <p class="doctor-meta">${doc.exp}</p>
      `;
      doctorGrid.appendChild(card);
    });
  }

  renderDoctors("all");

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderDoctors(chip.dataset.dept);
    });
  });
}

// ---------- Appointment form ----------
const appointmentForm = document.getElementById("appointment-form");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const dept = document.getElementById("department").value;
    const date = document.getElementById("date").value;
    const successMsg = document.getElementById("form-success");

    successMsg.textContent = `Thanks, ${name}! Your ${dept} appointment request for ${date} has been received. We'll confirm shortly.`;
    appointmentForm.reset();
  });
}

// ---------- Contact form ----------
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const successMsg = document.getElementById("contact-success");

    successMsg.textContent = `Thanks, ${name}! We've received your message and will reply soon.`;
    contactForm.reset();
  });
}
