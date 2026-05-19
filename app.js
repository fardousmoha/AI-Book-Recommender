const STORAGE_KEY = "ai-book-recommender:personal-system:v1";
const GOAL_KEY = "ai-book-recommender:goal";

const catalog = [
  {
    title: "Can't Hurt Me",
    author: "David Goggins",
    genre: "Motivation",
    mood: ["discipline", "mindset", "goals", "resilience"],
    why: "high-intensity personal growth that matches your interest in success, goals, and direct life advice"
  },
  {
    title: "Mindset",
    author: "Carol S. Dweck",
    genre: "Personal Development",
    mood: ["mindset", "growth", "learning", "success"],
    why: "a strong follow-up if you like practical books about habits, growth, and effectiveness"
  },
  {
    title: "The Millionaire Next Door",
    author: "Thomas J. Stanley",
    genre: "Finance",
    mood: ["money", "wealth", "habits", "practical"],
    why: "pairs well with your finance picks and focuses on behavior, saving, and wealth-building habits"
  },
  {
    title: "Your Money or Your Life",
    author: "Vicki Robin",
    genre: "Finance",
    mood: ["money", "purpose", "lifestyle", "mindset"],
    why: "connects money decisions with values, purpose, and long-term independence"
  },
  {
    title: "Digital Minimalism",
    author: "Cal Newport",
    genre: "Productivity",
    mood: ["focus", "distractions", "deep-work", "habits"],
    why: "a natural next step from Deep Work if you want fewer distractions and better focus"
  },
  {
    title: "Make Time",
    author: "Jake Knapp and John Zeratsky",
    genre: "Productivity",
    mood: ["focus", "habits", "daily", "practical"],
    why: "practical daily routines for focus, energy, and better use of time"
  },
  {
    title: "Design Patterns",
    author: "Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides",
    genre: "Programming",
    mood: ["coding", "architecture", "developers", "practice"],
    why: "deepens your programming shelf after Clean Code and The Pragmatic Programmer"
  },
  {
    title: "Code Complete",
    author: "Steve McConnell",
    genre: "Programming",
    mood: ["coding", "developers", "quality", "practice"],
    why: "a broad software construction guide that fits your developer-focused reading"
  },
  {
    title: "Grokking Algorithms",
    author: "Aditya Y. Bhargava",
    genre: "Computer Science",
    mood: ["algorithms", "learning", "computer", "students"],
    why: "a friendlier algorithm bridge before or alongside Introduction to Algorithms"
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Dystopian Fiction",
    mood: ["dystopian", "society", "power", "story"],
    why: "a classic dystopian companion to 1984 with a different kind of social warning"
  },
  {
    title: "Animal Farm",
    author: "George Orwell",
    genre: "Classic Fiction",
    mood: ["politics", "power", "classic", "story"],
    why: "short, powerful, and thematically close to your interest in 1984"
  },
  {
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    genre: "Fantasy",
    mood: ["adventure", "fantasy", "story", "classic"],
    why: "a warm fantasy adventure if you enjoyed the magical entry point of Harry Potter"
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    genre: "Motivation",
    mood: ["purpose", "meaning", "life", "resilience"],
    why: "a deeper purpose-and-resilience pick after Ikigai and The Alchemist"
  },
  {
    title: "The Compound Effect",
    author: "Darren Hardy",
    genre: "Self-Help",
    mood: ["habits", "daily", "success", "small"],
    why: "strongly aligned with small habit-building and long-term consistency"
  },
  {
    title: "Ego Is the Enemy",
    author: "Ryan Holiday",
    genre: "Self-Help",
    mood: ["mindset", "success", "discipline", "realistic"],
    why: "direct personal advice with a more reflective edge than typical motivation books"
  },
  {
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    genre: "Finance",
    mood: ["money", "investing", "wealth", "discipline"],
    why: "a more advanced finance recommendation after Rich Dad Poor Dad and The Psychology of Money"
  },
  {
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    genre: "Fiction",
    mood: ["emotional", "story", "destiny", "empathy"],
    why: "emotional fiction with moral weight if you liked inspirational and empathy-driven stories"
  }
];

const elements = {
  form: document.querySelector("#bookForm"),
  title: document.querySelector("#title"),
  author: document.querySelector("#author"),
  rating: document.querySelector("#rating"),
  genre: document.querySelector("#genre"),
  finishedStatus: document.querySelector("#finishedStatus"),
  finished: document.querySelector("#finished"),
  notes: document.querySelector("#notes"),
  goalInput: document.querySelector("#goalInput"),
  goalProgress: document.querySelector("#goalProgress"),
  goalMeter: document.querySelector("#goalMeter"),
  goalPace: document.querySelector("#goalPace"),
  recommendations: document.querySelector("#recommendations"),
  recommendationSummary: document.querySelector("#recommendationSummary"),
  refreshRecommendations: document.querySelector("#refreshRecommendations"),
  totalRead: document.querySelector("#totalRead"),
  avgRating: document.querySelector("#avgRating"),
  streak: document.querySelector("#streak"),
  pace: document.querySelector("#pace"),
  logSummary: document.querySelector("#logSummary"),
  exportCsv: document.querySelector("#exportCsv"),
  searchBooks: document.querySelector("#searchBooks"),
  genreFilter: document.querySelector("#genreFilter"),
  sortBooks: document.querySelector("#sortBooks"),
  bookList: document.querySelector("#bookList"),
  template: document.querySelector("#bookTemplate")
};

let books = loadBooks();
let recommendationOffset = 0;

elements.finished.valueAsDate = new Date();
elements.goalInput.value = localStorage.getItem(GOAL_KEY) || "24";

elements.finishedStatus.addEventListener("change", () => {
  elements.finished.disabled = elements.finishedStatus.value === "false";
  if (elements.finishedStatus.value === "false") {
    elements.finished.value = "";
  } else if (!elements.finished.value) {
    elements.finished.valueAsDate = new Date();
  }
});

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const isFinished = elements.finishedStatus.value === "true";
  const finishDate = isFinished ? elements.finished.value || toDateInput(new Date()) : "";

  books.push({
    id: crypto.randomUUID(),
    title: elements.title.value.trim(),
    author: elements.author.value.trim(),
    rating: Number(elements.rating.value),
    genre: elements.genre.value,
    isFinished,
    finished: finishDate,
    notes: elements.notes.value.trim(),
    createdAt: new Date().toISOString()
  });

  saveBooks();
  elements.form.reset();
  elements.rating.value = "4.8";
  elements.genre.value = "Self-Help";
  elements.finishedStatus.value = "true";
  elements.finished.valueAsDate = new Date();
  elements.finished.disabled = false;
  render();
});

elements.goalInput.addEventListener("input", () => {
  localStorage.setItem(GOAL_KEY, elements.goalInput.value);
  renderGoal();
});

elements.refreshRecommendations.addEventListener("click", () => {
  recommendationOffset = (recommendationOffset + 3) % catalog.length;
  renderRecommendations();
});

elements.exportCsv.addEventListener("click", exportCsv);
elements.searchBooks.addEventListener("input", renderBookList);
elements.genreFilter.addEventListener("change", renderBookList);
elements.sortBooks.addEventListener("change", renderBookList);

render();

function loadBooks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return seedBooks();

  try {
    return JSON.parse(saved);
  } catch {
    return seedBooks();
  }
}

function seedBooks() {
  const now = new Date();
  const finishedDates = [
    toDateInput(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - 2))),
    toDateInput(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - 8))),
    toDateInput(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - 15))),
    toDateInput(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - 22))),
    toDateInput(new Date(now.getFullYear(), Math.max(0, now.getMonth() - 1), 24)),
    toDateInput(new Date(now.getFullYear(), Math.max(0, now.getMonth() - 1), 18)),
    toDateInput(new Date(now.getFullYear(), Math.max(0, now.getMonth() - 1), 10)),
    toDateInput(new Date(now.getFullYear(), Math.max(0, now.getMonth() - 2), 26)),
    toDateInput(new Date(now.getFullYear(), Math.max(0, now.getMonth() - 2), 12))
  ];
  let dateIndex = 0;
  const personalBooks = [
    ["Atomic Habits", "James Clear", 4.8, "Self-Help", true, "Great for building small daily habits."],
    ["The Alchemist", "Paulo Coelho", 4.7, "Fiction", true, "Inspirational story about dreams and destiny."],
    ["Rich Dad Poor Dad", "Robert Kiyosaki", 4.6, "Finance", false, "Helpful for learning money mindset."],
    ["Think and Grow Rich", "Napoleon Hill", 4.5, "Motivation", true, "Strong lessons about success and goals."],
    ["Deep Work", "Cal Newport", 4.7, "Productivity", false, "Teaches focus and avoiding distractions."],
    ["Clean Code", "Robert C. Martin", 4.8, "Programming", true, "Excellent coding practices for developers."],
    ["Introduction to Algorithms", "Thomas H. Cormen", 4.6, "Computer Science", false, "Advanced but important for CS students."],
    ["The Psychology of Money", "Morgan Housel", 4.8, "Finance", true, "Easy-to-understand money lessons."],
    ["The Subtle Art of Not Giving a F*ck", "Mark Manson", 4.4, "Self-Help", false, "Direct and realistic life advice."],
    ["1984", "George Orwell", 4.7, "Dystopian Fiction", true, "Thought-provoking and powerful story."],
    ["To Kill a Mockingbird", "Harper Lee", 4.8, "Classic Fiction", true, "Emotional story about justice and empathy."],
    ["The Pragmatic Programmer", "Andrew Hunt", 4.9, "Programming", false, "Practical advice for software developers."],
    ["Ikigai", "Hector Garcia", 4.5, "Lifestyle", true, "Inspires balance and purpose in life."],
    ["Harry Potter and the Sorcerer's Stone", "J. K. Rowling", 4.9, "Fantasy", true, "Magical and fun adventure story."],
    ["The 7 Habits of Highly Effective People", "Stephen Covey", 4.8, "Personal Development", false, "Timeless principles for effectiveness."]
  ];

  return personalBooks.map(([title, author, rating, genre, isFinished, notes]) => ({
    id: crypto.randomUUID(),
    title,
    author,
    rating,
    genre,
    isFinished,
    finished: isFinished ? finishedDates[dateIndex++] : "",
    notes
  }));
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function render() {
  populateGenreFilter();
  renderGoal();
  renderStats();
  renderRecommendations();
  renderBookList();
}

function renderGoal() {
  const goal = Math.max(1, Number(elements.goalInput.value) || 1);
  const currentYear = new Date().getFullYear();
  const readThisYear = books.filter((book) => isBookFinished(book) && new Date(book.finished).getFullYear() === currentYear).length;
  const percentage = Math.min(100, Math.round((readThisYear / goal) * 100));
  const dayOfYear = getDayOfYear(new Date());
  const expected = Math.max(1, Math.round((goal / 365) * dayOfYear));
  const paceDelta = readThisYear - expected;

  elements.goalProgress.textContent = `${readThisYear} / ${goal}`;
  elements.goalMeter.style.width = `${percentage}%`;

  if (readThisYear === 0) {
    elements.goalPace.textContent = "Add your first book to calculate pace.";
  } else if (paceDelta >= 0) {
    elements.goalPace.textContent = `${percentage}% complete and ${paceDelta} book${paceDelta === 1 ? "" : "s"} ahead of pace.`;
  } else {
    elements.goalPace.textContent = `${percentage}% complete and ${Math.abs(paceDelta)} book${paceDelta === -1 ? "" : "s"} behind pace.`;
  }
}

function renderStats() {
  const finishedBooks = books.filter(isBookFinished);
  const total = finishedBooks.length;
  const average = books.length ? books.reduce((sum, book) => sum + book.rating, 0) / books.length : 0;
  const currentYearBooks = finishedBooks.filter((book) => new Date(book.finished).getFullYear() === new Date().getFullYear());
  const month = new Date().getMonth() + 1;

  elements.totalRead.textContent = total;
  elements.avgRating.textContent = average.toFixed(1);
  elements.streak.textContent = `${calculateStreak()} days`;
  elements.pace.textContent = (currentYearBooks.length / month).toFixed(1);
  elements.logSummary.textContent = books.length
    ? `${books.length} book${books.length === 1 ? "" : "s"} saved locally, ${total} finished.`
    : "Your books stay in this browser.";
}

function renderRecommendations() {
  const scored = scoreCatalog();
  const selected = rotate(scored, recommendationOffset).slice(0, 3);

  elements.recommendationSummary.textContent = books.length
    ? `Based on ${books.length} rated book${books.length === 1 ? "" : "s"}, genre fit, and note keywords.`
    : "Starter picks appear until you add ratings.";

  elements.recommendations.innerHTML = "";

  selected.forEach((item) => {
    const card = document.createElement("article");
    card.className = "recommendation-card";
    card.innerHTML = `
      <div>
        <div class="tag-row">
          <span class="tag">${item.genre}</span>
          <span class="tag score">${Math.round(item.score)}% match</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.author)}</p>
      </div>
      <p>${escapeHtml(item.reason)}</p>
    `;
    elements.recommendations.appendChild(card);
  });
}

function scoreCatalog() {
  const readTitles = new Set(books.map((book) => normalize(book.title)));
  const genreWeights = {};
  const keywordWeights = {};

  books.forEach((book) => {
    const ratingWeight = book.rating - 2.5;
    genreWeights[book.genre] = (genreWeights[book.genre] || 0) + ratingWeight;
    extractKeywords(book.notes).forEach((keyword) => {
      keywordWeights[keyword] = (keywordWeights[keyword] || 0) + ratingWeight;
    });
  });

  return catalog
    .filter((item) => !readTitles.has(normalize(item.title)))
    .map((item) => {
      const genreScore = (genreWeights[item.genre] || 0) * 12;
      const moodScore = item.mood.reduce((sum, mood) => sum + (keywordWeights[mood] || 0) * 8, 0);
      const qualityScore = 55;
      const score = clamp(qualityScore + genreScore + moodScore + stableBoost(item.title), 38, 98);
      const bestGenre = genreWeights[item.genre] > 0;
      const matchedMood = item.mood.find((mood) => keywordWeights[mood] > 0);
      const reasonParts = [
        bestGenre ? `You have rated ${item.genre.toLowerCase()} highly` : `This expands your shelf into ${item.genre.toLowerCase()}`,
        matchedMood ? `your notes point toward ${matchedMood} books` : item.why
      ];

      return {
        ...item,
        score,
        reason: `Why it matches: ${reasonParts.join(", ")}.`
      };
    })
    .sort((a, b) => b.score - a.score);
}

function renderBookList() {
  const query = elements.searchBooks.value.trim().toLowerCase();
  const genre = elements.genreFilter.value;
  const sort = elements.sortBooks.value;
  const filtered = books
    .filter((book) => genre === "All" || book.genre === genre)
    .filter((book) => {
      const haystack = `${book.title} ${book.author} ${book.notes}`.toLowerCase();
      return !query || haystack.includes(query);
    })
    .sort((a, b) => {
      if (sort === "rating-desc") return b.rating - a.rating || compareFinishedDate(a, b);
      if (sort === "title-asc") return a.title.localeCompare(b.title);
      return compareFinishedDate(a, b);
    });

  elements.bookList.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = books.length ? "No books match the current filters." : "Add a book to start building recommendations.";
    elements.bookList.appendChild(empty);
    return;
  }

  filtered.forEach((book) => {
    const node = elements.template.content.firstElementChild.cloneNode(true);
    node.querySelector("h3").textContent = book.title;
    const status = isBookFinished(book) ? `finished ${formatDate(book.finished)}` : "not finished";
    node.querySelector(".book-meta").textContent = `${book.author} \u2022 ${book.genre} \u2022 ${status}`;
    node.querySelector(".book-notes").textContent = book.notes || "No notes yet.";
    node.querySelector(".rating-pill").textContent = `${book.rating.toFixed(1)} / 5`;
    node.querySelector(".delete-btn").addEventListener("click", () => {
      books = books.filter((item) => item.id !== book.id);
      saveBooks();
      render();
    });
    elements.bookList.appendChild(node);
  });
}

function populateGenreFilter() {
  const current = elements.genreFilter.value || "All";
  const genres = [...new Set(books.map((book) => book.genre))].sort();
  elements.genreFilter.innerHTML = `<option value="All">All genres</option>`;
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    elements.genreFilter.appendChild(option);
  });
  elements.genreFilter.value = genres.includes(current) ? current : "All";
}

function exportCsv() {
  const rows = [
    ["Title", "Author", "Rating", "Genre", "Finished", "Finish Date", "Notes"],
    ...books.map((book) => [book.title, book.author, `${book.rating}/5`, book.genre, isBookFinished(book) ? "Yes" : "No", book.finished, book.notes])
  ];
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `reading-log-${toDateInput(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function calculateStreak() {
  const finishedBooks = books.filter(isBookFinished);
  if (!finishedBooks.length) return 0;

  const days = new Set(finishedBooks.map((book) => book.finished));
  const cursor = new Date();
  let streak = 0;

  while (days.has(toDateInput(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function isBookFinished(book) {
  return book.isFinished !== false && Boolean(book.finished);
}

function compareFinishedDate(a, b) {
  if (isBookFinished(a) && !isBookFinished(b)) return -1;
  if (!isBookFinished(a) && isBookFinished(b)) return 1;
  return String(b.finished || "").localeCompare(String(a.finished || ""));
}

function extractKeywords(text) {
  const stopWords = new Set(["the", "and", "but", "with", "for", "from", "that", "this", "very", "book", "read", "really", "wanted"]);
  return normalize(text)
    .split(/\s+/)
    .filter((word) => word.length > 3 && !stopWords.has(word));
}

function rotate(items, offset) {
  if (!items.length) return [];
  const start = offset % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function stableBoost(value) {
  return normalize(value).split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 5;
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

function toDateInput(date) {
  return date.toISOString().slice(0, 10);
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
