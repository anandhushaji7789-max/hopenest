document.addEventListener("DOMContentLoaded", () => {
  // Backward navigation (back button)
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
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

  // Login logic with backend API
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      if (!email || !password) {
        alert("⚠️ Please enter both email and password.");
        return;
      }

      // Show loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      showLoading(submitBtn);

      try {
        // Call API to login
        const response = await apiRequest('/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            email: email,
            password: password
          })
        });

        // Save auth token and user data
        setAuthToken(response.token);
        setCurrentUser(response.user);

        // Redirect based on user role
        const routes = {
          donor: "your-project-folder/donordb.html", 
          user: "user-flow/userdb.html", 
          admin: "admindb.html"
        };

        const role = response.user.role;
        alert(`✅ Welcome back, ${response.user.name}!`);
        window.location.href = routes[role] || "index.html";
        
      } catch (error) {
        hideLoading(submitBtn);
        alert(`❌ Login failed: ${error.message}`);
      }
    });
  }

  // Sign up link - redirect to role selection
  const signupLink = document.getElementById("signupLink");
  if (signupLink) {
    signupLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "role.html";
    });
  }
});


