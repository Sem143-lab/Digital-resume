// Theme switch: remember the visitor's choice in this browser.
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("sandesh-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}
updateThemeButton();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const theme = document.body.classList.contains("light-mode") ? "light" : "dark";
  localStorage.setItem("sandesh-theme", theme);
  updateThemeButton();
});

function updateThemeButton() {
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "🌙 Dark" : "☀️ Light";
  themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}

// Typing animation
const typing = document.getElementById("typing");
const roles = ["Aspiring Full Stack Developer", "Web Developer", "Python Learner"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  typing.textContent = currentRole.slice(0, charIndex + (deleting ? -1 : 1));
  charIndex += deleting ? -1 : 1;

  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex === currentRole.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

// Print or save as PDF using the browser's print dialog.
document.getElementById("printBtn").addEventListener("click", () => window.print());

// Reveal sections/cards as they enter the viewport.
const revealItems = document.querySelectorAll(".section, .skill-card, .project-card, .education-card");
revealItems.forEach(item => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();
