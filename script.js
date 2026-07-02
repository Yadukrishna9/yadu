// ============================================================
// Simple client-side auth for the CV register.
// NOTE: this runs entirely in the browser (no server), so it
// only keeps out casual visitors — it is NOT real security.
// ============================================================

const VALID_USERNAME = "yadukrishna";
const VALID_PASSWORD = "yadu2003";
const SESSION_KEY = "yk_cv_authed";

// ---------- index.html (login page) ----------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  const errorBox = document.getElementById("loginError");
  const pwInput = document.getElementById("password");
  const pwToggle = document.getElementById("pwToggle");

  pwToggle.addEventListener("click", () => {
    const isHidden = pwInput.type === "password";
    pwInput.type = isHidden ? "text" : "password";
    pwToggle.textContent = isHidden ? "Hide" : "Show";
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = pwInput.value;

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      window.location.href = "cv.html";
    } else {
      errorBox.classList.add("show");
    }
  });
}

// ---------- cv.html (protected page) ----------
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  // guard: bounce back to login if not authenticated
  if (sessionStorage.getItem(SESSION_KEY) !== "true") {
    window.location.href = "index.html";
  }

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
  });
}
