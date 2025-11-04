document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const uploadBtn = document.getElementById("uploadBtn");
  const licenseFile = document.getElementById("licenseFile");
  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");

  // 👁️ Toggle password visibility
  togglePassword.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    togglePassword.textContent = type === "password" ? "👁️" : "🙈";
  });

  // 📤 Upload license file trigger
  uploadBtn.addEventListener("click", () => {
    licenseFile.click();
  });

  // 🧾 Validate and submit form
  donorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value.trim();
    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const licenseNumber = document.getElementById("licenseNumber").value.trim();
    const aadhaar = document.getElementById("aadhaar").value.trim();

    // ✅ Regex patterns for validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    const licensePattern = /^[A-Za-z0-9]{13}$/;
    const aadhaarPattern = /^\d{12}$/;
    const phonePattern = /^\d{10}$/;

    // 🚫 Validation checks
    if (!emailPattern.test(email)) {
      alert("❌ Invalid email format");
      return;
    }
    if (!passwordPattern.test(password)) {
      alert("❌ Password must contain 8+ chars, uppercase, lowercase, number, and special symbol");
      return;
    }
    if (!phonePattern.test(phone)) {
      alert("❌ Phone must be 10 digits");
      return;
    }
    if (!licensePattern.test(licenseNumber)) {
      alert("❌ License number must be 13 alphanumeric characters");
      return;
    }
    if (!aadhaarPattern.test(aadhaar)) {
      alert("❌ Aadhaar must be 12 digits");
      return;
    }
    if (!licenseFile.files.length) {
      alert("❌ Please upload your license file");
      return;
    }

    // ✅ Save donor data ONLY for CURRENT SESSION ATTEMPT
    sessionStorage.setItem("signupEmail", email);
    sessionStorage.setItem("signupPassword", password);
    sessionStorage.setItem("signupRole", "donor");
    sessionStorage.setItem("signupFullName", fullName);

    alert("✅ Signup successful!");
    window.location.href = "nxtpage.html";
  });
});



