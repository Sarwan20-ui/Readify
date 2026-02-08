// ===============================
// FEEDBACK PAGE 
// ===============================
document.addEventListener("DOMContentLoaded", () => {

  // ---------- Dark mode ----------
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("readify_theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    const circle = document.querySelector(".theme-circle");
    if (circle) circle.textContent = "🌙";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      const isDark = document.body.classList.contains("dark");
      localStorage.setItem("readify_theme", isDark ? "dark" : "light");

      const circle = document.querySelector(".theme-circle");
      if (circle) circle.textContent = "🌙";
    });
  }

  // ---------- Mobile hamburger  ----------
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");

      const expanded = hamburger.classList.contains("active");
      hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
    });

    // close on link click (mobile)
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
          hamburger.classList.remove("active");
          navMenu.classList.remove("open");
          hamburger.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // ---------- Newsletter (store email) ----------
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem("newsletterEmail", newsletterEmail.value.trim());
      newsletterMsg.textContent = "✅ Thanks! You are subscribed.";
      newsletterEmail.value = "";
    });
  }

  // ---------- Feedback save + show ----------
  const feedbackForm = document.getElementById("feedbackForm");
  const fbStatus = document.getElementById("fbStatus");
  const fbList = document.getElementById("fbList");

  function loadFeedback() {
    const data = JSON.parse(localStorage.getItem("readify_feedback") || "[]");

    if (!data.length) {
      fbList.innerHTML = `<p class="muted">No feedback yet.</p>`;
      return;
    }

    // show latest 3 feedback items
    const latest = data.slice(-3).reverse();
    fbList.innerHTML = latest.map(item => `
      <div class="item">
        <strong>${item.name}</strong> — <small>${"★".repeat(item.rating)} (${item.rating})</small><br/>
        <small>${item.date}</small>
        <p style="margin-top:8px;">${item.message}</p>
      </div>
    `).join("");
  }

  loadFeedback();

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("fbName").value.trim();
      const email = document.getElementById("fbEmail").value.trim();
      const rating = Number(document.getElementById("fbRating").value);
      const message = document.getElementById("fbMsg").value.trim();

      const feedbackItem = {
        name,
        email,
        rating,
        message,
        date: new Date().toLocaleDateString()
      };

      const old = JSON.parse(localStorage.getItem("readify_feedback") || "[]");
      old.push(feedbackItem);
      localStorage.setItem("readify_feedback", JSON.stringify(old));

      fbStatus.textContent = "✅ Feedback submitted successfully!";
      feedbackForm.reset();

      loadFeedback();
      setTimeout(() => fbStatus.textContent = "", 2500);
    });
  }
});
