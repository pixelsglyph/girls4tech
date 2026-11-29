// Data: an array of objects
const pioneers = [
  { name: "Ada Lovelace", year: 1843, text: "Wrote the first algorithm for Babbage's Analytical Engine." },
  { name: "Grace Hopper", year: 1952, text: "Created one of the first compilers and helped design COBOL." },
  { name: "ENIAC Six", year: 1946, text: "Six women who programmed ENIAC, one of the first electronic computers." },
  { name: "Margaret Hamilton", year: 1969, text: "Led the Apollo software team and coined 'software engineering'." },
  { name: "Radia Perlman", year: 1985, text: "Invented the Spanning Tree Protocol, key to modern networks." },
];

// Render cards in the DOM
const cardsEl = document.querySelector("#cards");

function renderCards(list) {
  cardsEl.innerHTML = list
    .map(
      (p) => `
      <article class="card">
        <span class="year">${p.year}</span>
        <h3>${p.name}</h3>
        <p>${p.text}</p>
      </article>`
    )
    .join("");
}

renderCards(pioneers);

// Filter by century
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");

    const era = button.dataset.era;
    const filtered =
      era === "all"
        ? pioneers
        : pioneers.filter((p) => Math.floor(p.year / 100) * 100 === Number(era));

    renderCards(filtered);
  });
});

// Dark mode, remembered in localStorage
const themeBtn = document.querySelector("#theme-btn");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("dark", dark);
}

setTheme(localStorage.getItem("dark") === "true");
themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));

// Quiz
const feedback = document.querySelector("#feedback");

document.querySelectorAll(".answers button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".answers button").forEach((b) => b.classList.remove("right", "wrong"));

    if (button.dataset.correct) {
      button.classList.add("right");
      feedback.textContent = "Correct! Ada Lovelace wrote it in 1843. 🎉";
    } else {
      button.classList.add("wrong");
      feedback.textContent = "Not quite, try again!";
    }
  });
});
