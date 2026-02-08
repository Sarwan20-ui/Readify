/* =========================
   1) AUTO ROTATING QUOTES
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const quotes = [
    '“A reader lives a thousand lives before he dies.” — George R. R. Martin',
    '“Books are a uniquely portable magic.” — Stephen King',
    '“So many books, so little time.” — Frank Zappa',
    '“Reading is to the mind what exercise is to the body.” — Joseph Addison',
    '“Today a reader, tomorrow a leader.” — Margaret Fuller'
  ];

  const quoteEl = document.getElementById("quoteText");
  let quoteIndex = 0;

  // Reusable function 
  function showQuote(i) {
    quoteEl.style.opacity = "0";
    quoteEl.style.transform = "translateY(8px)";

    setTimeout(() => {
      quoteEl.textContent = quotes[i];
      quoteEl.style.opacity = "1";
      quoteEl.style.transform = "translateY(0)";
    }, 250);
  }

  showQuote(quoteIndex);

  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    showQuote(quoteIndex);
  }, 5000);

  /* =========================
     2) AUTHOR OF THE DAY (date-based)
  ========================= */
  const authors = [
    { name: "J.K. Rowling", desc: "Known for the Harry Potter series and magical storytelling." },
    { name: "Stephen King", desc: "Famous for horror and thriller novels with strong characters." },
    { name: "George R. R. Martin", desc: "Best known for epic fantasy and the Game of Thrones world." },
    { name: "Agatha Christie", desc: "Legendary mystery writer with classic detective stories." },
    { name: "Mark Twain", desc: "Classic author known for humor and adventure storytelling." }
  ];

  // Make a stable "day number" and use it to pick an author
  const today = new Date();
  const dayNumber = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
  const chosen = authors[dayNumber % authors.length];

  document.getElementById("authorName").textContent = chosen.name;
  document.getElementById("authorDesc").textContent = chosen.desc;

  /* =========================
     3) NEWSLETTER (localStorage)
  ========================= */
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const msg = document.getElementById("newsletterMsg");

  // If user already subscribed, show it
  const savedEmail = localStorage.getItem("newsletterEmail");
  if (savedEmail) {
    msg.textContent = "Subscribed: " + savedEmail;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    localStorage.setItem("newsletterEmail", email);
    msg.textContent = "Thank you for subscribing!";
    emailInput.value = "";
  });

  /* =========================
     4) DARK MODE (localStorage)
  ========================= */
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Save preference
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
  });

  /* =========================
     5) HAMBURGER MENU 
  ========================= */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const rightControls = document.getElementById("rightControls");

  // Ensure menu is CLOSED on load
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

  // Close menu after clicking a link (mobile)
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
