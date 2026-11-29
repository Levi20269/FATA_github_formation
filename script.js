// ===== Configuration : à modifier pour chaque événement =====
const EVENT = {
  // La Côte d'Ivoire est en UTC+0 : 20h00 heure de CI = 20:00 UTC
  start: new Date("2026-11-29T20:00:00Z"),
  durationHours: 3,
  meetLink: "" // colle ici le lien complet du Google Meet
};

// ===== Menu mobile =====
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

// ===== Programme déroulant =====
document.querySelectorAll("#program button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
  });
});

// ===== Compte à rebours =====
const countdown = document.getElementById("countdown");

function updateCountdown() {
  const now = Date.now();
  const start = EVENT.start.getTime();
  const end = start + EVENT.durationHours * 3600 * 1000;

  if (now >= end) {
    countdown.textContent = "Cette masterclass est terminée. Rendez-vous à la prochaine session.";
    return false;
  }
  if (now >= start) {
    countdown.textContent = "La masterclass est en cours. Rejoignez le Meet maintenant.";
    return true;
  }

  const diff = start - now;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const parts = [];
  if (d) parts.push(d + " j");
  parts.push(h + " h", m + " min", s + " s");
  countdown.textContent = "Début dans " + parts.join(" ");
  return true;
}

if (updateCountdown()) {
  const timer = setInterval(() => {
    if (!updateCountdown()) clearInterval(timer);
  }, 1000);
}

// ===== Copier le lien du Meet =====
const copyBtn = document.getElementById("copy-link");
const hint = document.getElementById("copy-hint");

copyBtn.addEventListener("click", async () => {
  if (!EVENT.meetLink) {
    hint.textContent = "Ajoute le lien dans script.js (EVENT.meetLink).";
    return;
  }
  try {
    await navigator.clipboard.writeText(EVENT.meetLink);
    hint.textContent = "Lien copié.";
  } catch {
    hint.textContent = "Copie impossible. Sélectionne le lien manuellement.";
  }
  setTimeout(() => (hint.textContent = ""), 3000);
});