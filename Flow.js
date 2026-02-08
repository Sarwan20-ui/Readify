/* =========================
   1) NAVBAR (HAMBURGER) + THEME
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const rightControls = document.getElementById("rightControls");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");
      rightControls.classList.toggle("open");

      const expanded = hamburger.classList.contains("active");
      hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // Theme 
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("readifyTheme"); // "dark" or "light"

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("readifyTheme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  }

  // Newsletter (store email)
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem("newsletterEmail", newsletterEmail.value.trim());
      newsletterMsg.textContent = "Thank you for subscribing!";
      newsletterEmail.value = "";
    });
  }

  // Load completed books
  renderCompletedBooks();
});


/* =========================
   2) COZY SOUNDS 
   
========================= */
const sounds = {
  rain: new Audio("sounds/rain.mp3"),
  music: new Audio("sounds/music.mp3"),
  fire: new Audio("sounds/fireplace.mp3"),
  coffee: new Audio("sounds/coffee.mp3")
};

// loop all sounds
Object.values(sounds).forEach(a => a.loop = true);

function toggleSound(key, btn) {
  const audio = sounds[key];
  if (!audio) return;

  // If currently paused
  if (audio.paused) {
    // stop others 
    Object.keys(sounds).forEach(k => {
      if (k !== key) {
        sounds[k].pause();
        sounds[k].currentTime = 0;
        setButtonOff(k);
      }
    });

    audio.play().then(() => {
      btn.classList.add("on");
      btn.setAttribute("aria-pressed", "true");
      btn.querySelector(".toggle-text").textContent = "ON";
    }).catch(() => {
      alert("Sound file not found. Add mp3 files inside a 'sounds' folder.");
    });

  } else {
    audio.pause();
    audio.currentTime = 0;
    btn.classList.remove("on");
    btn.setAttribute("aria-pressed", "false");
    btn.querySelector(".toggle-text").textContent = "OFF";
  }
}

function setButtonOff(key) {
  const btn = document.querySelector(`.toggle-btn[data-sound="${key}"]`);
  if (!btn) return;
  btn.classList.remove("on");
  btn.setAttribute("aria-pressed", "false");
  btn.querySelector(".toggle-text").textContent = "OFF";
}

// attach toggle events
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;

  const key = btn.getAttribute("data-sound");
  toggleSound(key, btn);
});


/* =========================
   3) COMPLETED BOOKS (localStorage)
========================= */
const STORAGE_KEY = "readifyCompletedBooks";

const addBookBtn = document.getElementById("addBookBtn");
if (addBookBtn) {
  addBookBtn.addEventListener("click", () => {
    const title = prompt("Book title?");
    if (!title) return;

    const author = prompt("Author name?");
    if (!author) return;

    const date = prompt("Completed date? (Example: January 20, 2026)");
    if (!date) return;

   
    const cover = prompt("Cover image file name? (Example: H.jpg) \n(Leave blank to use default)");
    const coverPath = cover && cover.trim() !== "" ? cover.trim() : "H.jpg";

    const books = getCompletedBooks();
    books.push({ title, author, date, cover: coverPath });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));

    renderCompletedBooks();
  });
}

function getCompletedBooks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function renderCompletedBooks() {
  const list = document.getElementById("bookList");
  const emptyMsg = document.getElementById("emptyMsg");
  if (!list) return;

  const books = getCompletedBooks();

  // clear list
  list.innerHTML = "";
  if (books.length === 0) {
    list.appendChild(emptyMsg);
    emptyMsg.style.display = "block";
    return;
  }

  // hide empty msg
  if (emptyMsg) emptyMsg.style.display = "none";

  books.forEach((b, index) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img class="book-cover" src="${b.cover}" alt="Book cover">
      <div class="book-info">
        <h3>${b.title}</h3>
        <p>by ${b.author}</p>
        <p class="book-date">Completed on: ${b.date}</p>
      </div>
      <button class="delete-btn" aria-label="Delete book" title="Delete">🗑️</button>
    `;

    // delete
    card.querySelector(".delete-btn").addEventListener("click", () => {
      const updated = getCompletedBooks();
      updated.splice(index, 1);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      renderCompletedBooks();
    });

    list.appendChild(card);
  });
}
