const screens = document.querySelectorAll(".screen");
const tabButtons = document.querySelectorAll(".tabbar button");
const modal = document.getElementById("modal");
const timerEl = document.getElementById("timer");
const timerCard = document.getElementById("timerCard");
let interval;

function go(id){
  screens.forEach(s => s.classList.remove("active"));
  const target = document.getElementById(id);
  if(target) target.classList.add("active");

  tabButtons.forEach(b => b.classList.remove("active"));
  const map = {home:0, workout:1, progress:2, coach:3, profile:4};
  if(map[id] !== undefined && tabButtons[map[id]]) tabButtons[map[id]].classList.add("active");
}

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => go(btn.dataset.go));
});

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => go(btn.dataset.tab));
});

document.querySelectorAll("[data-choice]").forEach(choice => {
  choice.addEventListener("click", () => {
    document.querySelectorAll("[data-choice]").forEach(c => c.classList.remove("active"));
    choice.classList.add("active");
  });
});

document.querySelectorAll(".exercise").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("detailName").textContent = card.dataset.exercise;
    document.getElementById("detailMeta").textContent = `${card.dataset.sets} · ${card.dataset.rest} recovery`;
    document.getElementById("detailWeight").textContent = card.dataset.weight;
    document.getElementById("detailImage").style.backgroundImage = `url(${card.dataset.img})`;
    timerCard.style.display = "none";
    timerEl.textContent = "01:30";
    go("exercise");
  });
});

document.getElementById("completeSet").addEventListener("click", () => {
  timerCard.style.display = "block";
  modal.classList.add("show");
  clearInterval(interval);
  let seconds = 90;
  interval = setInterval(() => {
    seconds--;
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    timerEl.textContent = `${m}:${s}`;
    if(seconds <= 0) clearInterval(interval);
  }, 1000);
});

document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("show"));
document.getElementById("continueBtn").addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", e => {
  if(e.target === modal) modal.classList.remove("show");
});
