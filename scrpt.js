const song = document.getElementById("loveSong");
const toggle = document.getElementById("musicToggle");
const label = toggle.querySelector("span");
const pages = [...document.querySelectorAll(".page")];
const book = document.getElementById("book");
const previous = document.getElementById("prevPage");
const next = document.getElementById("nextPage");
let currentPage = 0;

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => {
    const turned = i < currentPage;
    page.classList.toggle("turned", turned);
    page.style.zIndex = String(turned ? i + 1 : pages.length - i + 10);
    page.setAttribute("aria-hidden", String(turned));
  });
  previous.disabled = currentPage === 0;
  next.disabled = currentPage === pages.length - 1;
}

function updateMusicButton(isPlaying) {
  toggle.setAttribute("aria-pressed", String(isPlaying));
  label.textContent = isPlaying ? "Pausar canción" : "Reproducir canción";
}

async function playSong() {
  try { await song.play(); updateMusicButton(true); }
  catch { updateMusicButton(false); }
}

function turnPage(direction) { showPage(currentPage + direction); }
next.addEventListener("click", event => { event.stopPropagation(); turnPage(1); });
previous.addEventListener("click", event => { event.stopPropagation(); turnPage(-1); });
book.addEventListener("click", event => {
  if (event.target.closest("button")) return;
  const rect = book.getBoundingClientRect();
  turnPage(event.clientX - rect.left < rect.width * .28 ? -1 : 1);
});
book.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") turnPage(1);
  if (event.key === "ArrowLeft") turnPage(-1);
});
toggle.addEventListener("click", () => {
  if (song.paused) playSong();
  else { song.pause(); updateMusicButton(false); }
});
song.addEventListener("play", () => updateMusicButton(true));
song.addEventListener("pause", () => updateMusicButton(false));
showPage(0);
