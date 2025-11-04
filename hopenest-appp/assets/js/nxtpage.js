document.addEventListener("DOMContentLoaded", () => {
  // Backward navigation (back button)
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      sessionStorage.removeItem("selectedRole");
      window.location.href = "role.html";
    });
  }

  // Password visibility toggle
  const pwdInput = document.getElementById("password");
  const eyeToggle = document.getElementById("togglePassword");
  if (eyeToggle && pwdInput) {
    eyeToggle.addEventListener("click", () => {
      if (pwdInput.type === "password") {
        pwdInput.type = "text";
        eyeToggle.textContent = "🙈";
      } else {
        pwdInput.type = "password";
        eyeToggle.textContent = "👁️";
      }
    });
  }

  // Login logic (single-session validation)
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const sessionEmail = sessionStorage.getItem("signupEmail");
      const sessionPassword = sessionStorage.getItem("signupPassword");
      const role = sessionStorage.getItem("signupRole");

      if (!sessionEmail || !sessionPassword) {
        alert("No signup attempt found for this session.");
        return;
      }

      if (email === sessionEmail && password === sessionPassword) {
        // Success: redirect to dashboard
        const routes = {
          // Assuming 'donordb.html' is inside the 'your-project-folder'
          donor: "your-project-folder/donordb.html", 
          
          // FIX: The user dashboard is inside the 'user-flow' folder
          user: "user-flow/userdb.html", 
          
          // Assuming 'admindb.html' is in the root folder
          admin: "admindb.html"
        };
        
        // This will redirect to the correct dashboard based on the stored role
        window.location.href = routes[role] || "nxtpage.html";
      } else {
        alert("❌ Invalid credentials for this session.");
      }
    });
  }
});


