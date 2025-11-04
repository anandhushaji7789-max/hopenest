document.addEventListener("DOMContentLoaded", () => {
  const splash = document.querySelector(".splash-container");

  // Total animation time before fade
  const totalTime = 4800; // slightly longer due to delays

  setTimeout(() => {
    splash.classList.add("fade-out");
  }, totalTime);

  // Redirect to login page
  setTimeout(() => {
    window.location.href = "login.html";
  }, totalTime + 1200);
});


