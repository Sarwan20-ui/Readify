document.addEventListener("DOMContentLoaded", () => {
 
  const IMAGE_FOLDER = "";
  /* =========================
     1) BOOK DATA (JS OBJECT / JSON STYLE)
     
  ========================= */
  const books = [
    {
      id: 1,
      title: "Harry Potter and the Sorcerer’s Stone",
      author: "J.K. Rowling",
      genre: "Fantasy",
      image: "H.jpg",  
      synopsis:
        "Harry discovers he is a wizard and begins his journey at Hogwarts, where he finds friendship, mystery, and magic.",
      series: ["Prequel: None", "Sequel: Harry Potter and the Chamber of Secrets"],
      reviews: [
        { platform: "Goodreads", rating: "4.5/5", text: "Magical and fun read." },
        { platform: "Amazon", rating: "4.8/5", text: "Great story for all ages." }
      ]
    },
    {
      id: 2,
      title: "Diary of a Wimpy Kid",
      author: "Jeff Kinney",
      genre: "Comedy",
      image: "W.jpg",  
      synopsis:
        "Greg Heffley shares his middle-school life with funny problems, awkward moments, and everyday drama.",
      series: ["Prequel: None", "Sequel: Rodrick Rules"],
      reviews: [
        { platform: "Goodreads", rating: "4.1/5", text: "Funny and easy to read." },
        { platform: "Common Sense", rating: "4/5", text: "Perfect for teens." }
      ]
    },
    {
      id: 3,
      title: "Mockingbird",
      author: "Harper Lee",
      genre: "Classic",
      image: "M.jpg",  
      synopsis:
        "A powerful story about justice and morality, seen through the eyes of a child in a small town.",
      series: ["Prequel: Go Set a Watchman", "Sequel: None"],
      reviews: [
        { platform: "Goodreads", rating: "4.3/5", text: "A timeless classic." },
        { platform: "Amazon", rating: "4.7/5", text: "Important and emotional." }
      ]
    }
  ];

  /* =========================
     2) ELEMENTS
  ========================= */
  const booksContainer = document.getElementById("booksContainer");
  const searchBox = document.getElementById("searchBox");
  const genreSelect = document.getElementById("genreSelect");
  const navSearchInput = document.getElementById("searchInput");

  /* Modal elements */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalAuthor = document.getElementById("modalAuthor");
  const modalGenre = document.getElementById("modalGenre");
  const modalSynopsis = document.getElementById("modalSynopsis");
  const modalSeries = document.getElementById("modalSeries");
  const modalReviews = document.getElementById("modalReviews");

  /* =========================
     3) GENRE DROPDOWN POPULATE
  ========================= */
  const genres = ["All", ...new Set(books.map(b => b.genre))];
  genres.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g === "All" ? "All Genres" : g;
    genreSelect.appendChild(opt);
  });

  /* =========================
     4) RENDER BOOK CARDS
     
  ========================= */
  function renderBooks(list) {
    booksContainer.innerHTML = "";

    list.forEach(book => {
      const card = document.createElement("div");
      card.className = "book-card";
      card.tabIndex = 0; 

      card.innerHTML = `
        <img class="book-cover" src="${IMAGE_FOLDER + book.image}" alt="${book.title} cover">
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author}</div>
      `;

      // click = open modal
      card.addEventListener("click", () => openModal(book));

      // enter key = open modal
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter") openModal(book);
      });

      booksContainer.appendChild(card);
    });
  }

  /* =========================
     5) FILTER / SEARCH
     - search by title OR author
     - filter by genre
  ========================= */
  function applyFilters() {
    const text = (searchBox.value || "").toLowerCase().trim();
    const selectedGenre = genreSelect.value;

    const filtered = books.filter(b => {
      const matchText =
        b.title.toLowerCase().includes(text) ||
        b.author.toLowerCase().includes(text);

      const matchGenre = (selectedGenre === "All") || (b.genre === selectedGenre);

      return matchText && matchGenre;
    });

    renderBooks(filtered);
  }

  // search input events
  searchBox.addEventListener("input", applyFilters);
  genreSelect.addEventListener("change", applyFilters);

  
  if (navSearchInput) {
    navSearchInput.addEventListener("input", () => {
      searchBox.value = navSearchInput.value;
      applyFilters();
    });
  }

  /* =========================
     6) MODAL OPEN/CLOSE
  ========================= */
  function openModal(book) {
    modalImg.src = IMAGE_FOLDER + book.image;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = "By " + book.author;
    modalGenre.textContent = book.genre;

    modalSynopsis.textContent = book.synopsis;

    // Series list
    modalSeries.innerHTML = "";
    book.series.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      modalSeries.appendChild(li);
    });

    // Reviews table rows
    modalReviews.innerHTML = "";
    book.reviews.forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${r.platform}</td>
        <td>${r.rating}</td>
        <td>${r.text}</td>
      `;
      modalReviews.appendChild(tr);
    });

    modalBackdrop.classList.add("show");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("show");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeModal);

  // click outside modal closes it
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // ESC closes modal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* =========================
     7) NEWSLETTER 
  ========================= */
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const msg = document.getElementById("newsletterMsg");

  const savedEmail = localStorage.getItem("newsletterEmail");
  if (savedEmail) msg.textContent = "Subscribed: " + savedEmail;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    localStorage.setItem("newsletterEmail", email);
    msg.textContent = "Thank you for subscribing!";
    emailInput.value = "";
  });

  /* =========================
     8) DARK MODE 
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
     9) HAMBURGER MENU 
  ========================= */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const rightControls = document.getElementById("rightControls");

  hamburger.classList.remove("active");
  navMenu.classList.remove("open");
  if (rightControls) rightControls.classList.remove("open");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("open");
    if (rightControls) rightControls.classList.toggle("open");

    const expanded = hamburger.classList.contains("active");
    hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
        if (rightControls) rightControls.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* =========================
     10) FIRST RENDER
  ========================= */
  renderBooks(books);
});
