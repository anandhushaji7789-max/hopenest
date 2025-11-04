document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("adminSignupForm");

  // ✅ Allowed admin accounts
  const allowedAdmins = [
    { email: "vikusambhu23@gmail.com", password: "Vign@2005" },
    { email: "yoursecondadmin@gmail.com", password: "YourPass2" }
  ];

  // 👁️ Toggle password visibility
  window.togglePassword = function (id, el) {
    const input = document.getElementById(id);
    if (input.type === "password") {
      input.type = "text";
      el.textContent = "🙈";
    } else {
      input.type = "password";
      el.textContent = "👁️";
    }
  };

  // 📝 Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const fullName = document.getElementById("fullname").value.trim();
    const password = document.getElementById("password").value.trim();
    const phone = document.getElementById("phone").value.trim();

    // 📧 Email validation (only Gmail allowed)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailPattern.test(email)) {
      alert("❌ Please enter a valid Gmail address.");
      return;
    }

    // 📱 Phone validation
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      alert("❌ Phone number must be exactly 10 digits.");
      return;
    }

    // 🔐 Admin check
    const validAdmin = allowedAdmins.find(
      (admin) => 
        admin.email.toLowerCase() === email && admin.password === password
    );

    if (!validAdmin) {
      alert("❌ Access denied! Only authorized admins can sign in.");
      console.warn("Unauthorized login attempt:", email);
      return;
    }

    // ✅ Save admin credentials ONLY for current session attempt
    sessionStorage.setItem("signupEmail", email);
    sessionStorage.setItem("signupPassword", password);
    sessionStorage.setItem("signupRole", "admin");
    sessionStorage.setItem("signupFullName", fullName);

    alert(`✅ Welcome, ${fullName}! Redirecting to login...`);
    window.location.href = "nxtpage.html";
  });

  // ⬅ Back button
  const backButton = document.getElementById("backBtn");
  if (backButton) {
    backButton.addEventListener("click", () => {
      window.location.href = "role.html";
    });
  }
});




