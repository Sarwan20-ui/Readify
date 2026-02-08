document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     ELEMENTS
  ========================= */
  const totalPagesEl = document.getElementById("totalPages");
  const pagesReadEl  = document.getElementById("pagesRead");
  const speedEl      = document.getElementById("speed");

  const calcBtn      = document.getElementById("calcBtn");
  const saveBtn      = document.getElementById("saveBtn");

  const percentText  = document.getElementById("percentText");
  const progressRing = document.getElementById("progressRing");
  const finishText   = document.getElementById("finishText");
  const msg          = document.getElementById("msg");

  /* =========================
     1) LOAD SAVED PROGRESS (localStorage)
  ========================= */
  const saved = localStorage.getItem("readifyProgress");
  if (saved) {
    const data = JSON.parse(saved);
    totalPagesEl.value = data.totalPages || "";
    pagesReadEl.value = data.pagesRead || "";
    speedEl.value = data.speed || "";
    // If they had calculated before, show it
    if (data.percent != null) updateUI(data.percent, data.finishMessage);
  }

  /* =========================
     2) CALCULATE PROGRESS
  ========================= */
  calcBtn.addEventListener("click", () => {
    const total = Number(totalPagesEl.value);
    const read  = Number(pagesReadEl.value);
    const speed = Number(speedEl.value);

    // Basic validation (first-year simple)
    if (!total || total <= 0) return showMsg("Please enter Total pages (must be > 0).");
    if (read < 0) return showMsg("Pages read cannot be negative.");
    if (read > total) return showMsg("Pages read cannot be greater than total pages.");
    if (!speed || speed <= 0) return showMsg("Please enter Reading speed (must be > 0).");

    const percent = Math.round((read / total) * 100);

    // Finish time
    const remaining = total - read;
    const daysNeeded = Math.ceil(remaining / speed);

    const finishDate = new Date();
    finishDate.setDate(finishDate.getDate() + daysNeeded);

    const finishMsg =
      remaining === 0
        ? "You already finished this book 🎉"
        : `About ${daysNeeded} day(s) (around ${finishDate.toDateString()})`;

    // Update UI with animation
    updateUI(percent, finishMsg);

    // Clear message
    showMsg("");
  });

  /* =========================
     3) SAVE PROGRESS (localStorage)
  ========================= */
  saveBtn.addEventListener("click", () => {
    const total = Number(totalPagesEl.value);
    const read  = Number(pagesReadEl.value);
    const speed = Number(speedEl.value);

    // Save only if values exist
    if (!total || total <= 0) return showMsg("Enter values first, then save.");

    const currentPercent = parseInt(percentText.textContent) || 0;

    const data = {
      totalPages: total,
      pagesRead: read,
      speed: speed,
      percent: currentPercent,
      finishMessage: finishText.textContent
    };

    localStorage.setItem("readifyProgress", JSON.stringify(data));
    showMsg("Progress saved ✅");
  });

  /* =========================
     UI UPDATE (ring + animated counter)
  ========================= */
  function updateUI(targetPercent, finishMsg) {
    finishText.textContent = finishMsg;

    // Ring uses CSS variable --p
    progressRing.style.setProperty("--p", targetPercent);

    // Animate counter (0 -> target)
    const start = parseInt(percentText.textContent) || 0;
    animateNumber(start, targetPercent, 600);
  }

  function animateNumber(from, to, duration) {
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.round(from + (to - from) * progress);
      percentText.textContent = value + "%";
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function showMsg(text) {
    msg.textContent = text;
  }

  /* =========================
     4) NEWSLETTER 
  ========================= */
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  const savedEmail = localStorage.getItem("newsletterEmail");
  if (savedEmail) newsletterMsg.textContent = "Subscribed: " + savedEmail;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    localStorage.setItem("newsletterEmail", email);
    newsletterMsg.textContent = "Thank you for subscribing!";
    emailInput.value = "";
  });

  /* =========================
     5) DARK MODE 
  ========================= */
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") document.body.classList.add("dark");

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
  });

  /* =========================
     6) HAMBURGER MENU 
  ========================= */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const rightControls = document.getElementById("rightControls");

  hamburger.classList.remove("active");
  navMenu.classList.remove("open");
  rightControls.classList.remove("open");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("open");
    rightControls.classList.toggle("open");

    const expanded = hamburger.classList.contains("active");
    hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
        rightControls.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  });
});
