document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const backBtn = document.getElementById("backBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const termsAccepted = document.getElementById("terms").checked;

    // 🧩 Validation checks
    if (!fullName || !email || !password || !confirmPassword) {
      alert("⚠️ Please fill in all required fields.");
      return;
    }

    if (password.length < 6) {
      alert("⚠️ Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    if (!termsAccepted) {
      alert("⚠️ You must agree to the terms & conditions.");
      return;
    }

    // 🗂️ Save user data for THIS SESSION ONLY
    sessionStorage.setItem("signupFullName", fullName);
    sessionStorage.setItem("signupEmail", email);
    sessionStorage.setItem("signupPassword", password);
    sessionStorage.setItem("signupRole", "user"); // or "donor"/"admin" for other roles

    alert(`✅ Account created successfully! Welcome, ${fullName}.`);

    // Redirect to login page
    window.location.href = "nxtpage.html";
  });

  // 🔙 Back button → Role selection
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.location.href = "role.html";
    });
  }
});

// 👁️ Password toggle visibility
function togglePassword(id, el) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
    el.textContent = "🙈";
  } else {
    input.type = "password";
    el.textContent = "👁️";
  }
}

