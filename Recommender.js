document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     JSON-BASED RANDOM BOOK RECOMMENDER (books.json)
     - Uses stored JSON data (assignment requirement)
     - Filters by Genre + Length, then picks RANDOM
     - Keeps your existing HTML IDs the same (no HTML/CSS changes)
  ========================================================= */

  // ---------- 1) GET ELEMENTS (same IDs as your page) ----------
  const genreSelect = document.getElementById("genreSelect");
  const lengthSelect = document.getElementById("lengthSelect");

  const suggestBtn = document.getElementById("suggestBtn");
  const pickAgainBtn = document.getElementById("pickAgainBtn");
  const saveBtn = document.getElementById("saveBtn");

  const recCard = document.getElementById("recCard");
  const bookImg = document.getElementById("bookImg");
  const bookTitle = document.getElementById("bookTitle");
  const bookAuthor = document.getElementById("bookAuthor");
  const bookDesc = document.getElementById("bookDesc");
  const saveMsg = document.getElementById("saveMsg");

  let allBooks = [];
  let currentBook = null;

  // ---------- 2) UI HELPERS ----------
  function setLoadingUI() {
    currentBook = null;
    bookTitle.textContent = "Loading...";
    bookAuthor.textContent = "Please wait";
    bookDesc.textContent = "";
    saveMsg.textContent = "";
  }

  function setNoResultUI() {
    currentBook = null;
    bookTitle.textContent = "No book found";
    bookAuthor.textContent = "Try different filters";
    bookDesc.textContent = "";
    saveMsg.textContent = "";
    // keep existing image
  }

  function renderBook(book) {
    currentBook = book;

    bookImg.src = book.image || "W.jpg";
    bookImg.alt = (book.title || "Book") + " cover";

    bookTitle.textContent = book.title || "Unknown title";
    bookAuthor.textContent = "by " + (book.author || "Unknown author");

    const desc = book.description || "No description available.";
    bookDesc.textContent = desc.length > 220 ? desc.slice(0, 220) + "..." : desc;

    saveMsg.textContent = "";
  }

  function normalizeGenreForCompare(value) {
    // Your dropdown uses "Classics" but some data might use "Classic"
    if (!value) return "";
    const v = String(value).trim().toLowerCase();
    if (v === "classic") return "classics";
    return v;
  }

  // ---------- 3) LOAD books.json ----------
  async function loadBooks() {
    // IMPORTANT: This requires Live Server (http://...), not file://
    const res = await fetch("books.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load books.json");
    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error("books.json must be an array of book objects");
    }

    // Basic validation (first-year safe)
    allBooks = data.filter((b) => b && typeof b === "object");
  }

  // ---------- 4) FILTER + RANDOM PICK ----------
  function getFilteredBooks() {
    const selectedGenre = genreSelect ? genreSelect.value : "All";
    const selectedLength = lengthSelect ? lengthSelect.value : "All";

    return allBooks.filter((b) => {
      const bookGenre = normalizeGenreForCompare(b.genre);
      const bookLength = (b.length || "").trim();

      const genreOk =
        selectedGenre === "All" ||
        normalizeGenreForCompare(selectedGenre) === bookGenre;

      const lengthOk =
        selectedLength === "All" ||
        selectedLength === bookLength;

      return genreOk && lengthOk;
    });
  }

  function pickRandomFromList(list) {
    const randomIndex = Math.floor(Math.random() * list.length);
    renderBook(list[randomIndex]);
  }

  async function recommendRandomBook() {
    if (!Array.isArray(allBooks) || allBooks.length === 0) {
      setLoadingUI();
      try {
        await loadBooks();
      } catch (err) {
        console.error(err);
        setNoResultUI();
        return;
      }
    }

    const filtered = getFilteredBooks();
    if (filtered.length === 0) {
      setNoResultUI();
      return;
    }

    pickRandomFromList(filtered);
  }

  // ---------- 5) BUTTON EVENTS ----------
  if (suggestBtn) {
    suggestBtn.addEventListener("click", () => {
      recommendRandomBook();
    });
  }

  if (pickAgainBtn) {
    pickAgainBtn.addEventListener("click", () => {
      // Restart shake animation (your CSS uses .shake)
      if (recCard) {
        recCard.classList.remove("shake");
        void recCard.offsetWidth;
        recCard.classList.add("shake");
      }
      recommendRandomBook();
    });
  }

  // ---------- 6) SAVE TO READING LIST (localStorage) ----------
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!currentBook) return;

      const saved = localStorage.getItem("readingList");
      const list = saved ? JSON.parse(saved) : [];

      const already = list.some((b) => b.id === currentBook.id);
      if (!already) {
        list.push(currentBook);
        localStorage.setItem("readingList", JSON.stringify(list));
      }

      if (saveMsg) saveMsg.textContent = "✓ Recommendation saved to your Reading list!";
    });
  }

  /* =========================================================
     KEEP YOUR EXISTING FEATURES WORKING (SAFER VERSION)
     - Newsletter localStorage
     - Dark mode localStorage
     - Hamburger menu
  ========================================================= */

  // Newsletter
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  if (form && emailInput && newsletterMsg) {
    const savedEmail = localStorage.getItem("newsletterEmail");
    if (savedEmail) newsletterMsg.textContent = "Subscribed: " + savedEmail;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!email) return;

      localStorage.setItem("newsletterEmail", email);
      newsletterMsg.textContent = "Thank you for subscribing!";
      emailInput.value = "";
    });
  }

  // Dark mode
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") document.body.classList.add("dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const mode = document.body.classList.contains("dark") ? "dark" : "light";
      localStorage.setItem("theme", mode);
    });
  }

  // Hamburger menu
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const rightControls = document.getElementById("rightControls");

  // close on load safely
  if (hamburger) hamburger.classList.remove("active");
  if (navMenu) navMenu.classList.remove("open");
  if (rightControls) rightControls.classList.remove("open");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");
      if (rightControls) rightControls.classList.toggle("open");

      const expanded = hamburger.classList.contains("active");
      hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        if (hamburger) hamburger.classList.remove("active");
        if (navMenu) navMenu.classList.remove("open");
        if (rightControls) rightControls.classList.remove("open");
        if (hamburger) hamburger.setAttribute("aria-expanded", "false");
      }
    });
  });

  // ---------- 7) AUTO LOAD A RECOMMENDATION ON PAGE LOAD ----------
  // Shows a book immediately (nice UX)
  recommendRandomBook();
});
