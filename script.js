// Personalise these settings before publishing.
const INVITATION = {
  hostName: "Deva",
  eventDate: "2026-12-25T18:00:00+05:30",
  whatsappNumber: "", // Add the host's WhatsApp number with country code, digits only. Example: 919876543210
};

const sparkleLayer = document.querySelector(".sparkle-layer");
for (let i = 0; i < 42; i++) {
  const star = document.createElement("span");
  star.className = "sparkle";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  star.style.animationDuration = `${2 + Math.random() * 3}s`;
  sparkleLayer.appendChild(star);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const target = new Date(INVITATION.eventDate).getTime();
function updateCountdown() {
  const distance = target - Date.now();
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    document.querySelector(".countdown-caption").textContent = "The celebration day is here!";
    return;
  }
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const count = document.getElementById("guestCount").value;
  const message = `Hello ${INVITATION.hostName}, this is ${name}. ${attendance} for your Christmas celebration on 25 December 2026. Number of guests: ${count}.`;
  const status = document.getElementById("formStatus");
  if (!INVITATION.whatsappNumber) {
    status.textContent = "RSVP is ready. Add your WhatsApp number in script.js to activate sending.";
    return;
  }
  const url = `https://wa.me/${INVITATION.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  status.textContent = "Your WhatsApp RSVP message is ready to send.";
});

// Gentle bell-like tones generated locally; no audio file or external music is required.
let audioContext = null;
let ambienceTimer = null;
let toneIndex = 0;
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
function playTone() {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = notes[toneIndex++ % notes.length];
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.55);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.6);
}
musicToggle.addEventListener("click", async () => {
  if (ambienceTimer) {
    clearInterval(ambienceTimer); ambienceTimer = null;
    musicToggle.setAttribute("aria-pressed", "false"); musicLabel.textContent = "Sound off";
    if (audioContext) await audioContext.suspend();
  } else {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    playTone(); ambienceTimer = setInterval(playTone, 850);
    musicToggle.setAttribute("aria-pressed", "true"); musicLabel.textContent = "Sound on";
  }
});
