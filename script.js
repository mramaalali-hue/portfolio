/* =====================================================
   PORTFOLIO INTERACTIONS
===================================================== */

const body = document.body;
const html = document.documentElement;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

function readPreference(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { window.localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
}

function readSessionFlag(key) {
  try { return window.sessionStorage.getItem(key); } catch { return null; }
}

function saveSessionFlag(key, value) {
  try { window.sessionStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
}

/* MENU */
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
  menuOverlay.classList.add("open");
  menuOverlay.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true");
  body.classList.add("menu-open");
  closeMenu.focus();
}

function closeMenuFunction() {
  menuOverlay.classList.remove("open");
  menuOverlay.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
  body.classList.remove("menu-open");
}

menuBtn.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMenuFunction);
menuOverlay.addEventListener("click", (event) => {
  if (event.target === menuOverlay || event.target.classList.contains("menu-background")) {
    closeMenuFunction();
  }
});
document.querySelectorAll(".menu-content nav a").forEach((link) => {
  link.addEventListener("click", closeMenuFunction);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOverlay.classList.contains("open")) {
    closeMenuFunction();
    menuBtn.focus();
  }
});

/* LANGUAGE */
const languageBtn = document.getElementById("languageBtn");
let language = readPreference("language") === "en" ? "en" : "ar";

function setLanguage(lang) {
  language = lang;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = element.getAttribute(`data-${lang}`) || "";
  });

  languageBtn.textContent = lang === "ar" ? "EN" : "AR";
  languageBtn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  savePreference("language", lang);
}

setLanguage(language);
languageBtn.addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));

/* COLOR THEME */
const themeBtn = document.getElementById("themeBtn");
let theme = readPreference("theme") === "dark" ? "dark" : "light";

function setTheme(nextTheme) {
  theme = nextTheme;
  body.classList.toggle("dark", theme === "dark");
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  savePreference("theme", theme);
}

setTheme(theme);
themeBtn.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));

/* CUSTOM CURSOR + POINTER MOTION (DESKTOP ONLY) */
const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");
const shapes = document.querySelectorAll(".shape");
const orb = document.querySelector(".hero-orb");

if (isFinePointer.matches && !prefersReducedMotion.matches) {
  let mouseX = -100;
  let mouseY = -100;
  let ringX = mouseX;
  let ringY = mouseY;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

    const x = mouseX / Math.max(window.innerWidth, 1) - 0.5;
    const y = mouseY / Math.max(window.innerHeight, 1) - 0.5;
    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 10;
      shape.style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0)`;
    });
    orb.style.transform = `translate3d(${x * -20}px, ${y * -20}px, 0)`;
  }, { passive: true });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("mouseenter", () => cursorRing.classList.add("big"));
    element.addEventListener("mouseleave", () => cursorRing.classList.remove("big"));
  });
}

/* PROJECT TILT — DESKTOP ONLY */
if (isFinePointer.matches && !prefersReducedMotion.matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = (rect.height / 2 - y) / 65;
      const rotateY = (x - rect.width / 2) / 65;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(.995)`;
    }, { passive: true });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1200px) rotateX(0) rotateY(0) scale(1)";
    });
  });
}

/* SCROLL REVEAL — CONTENT REMAINS VISIBLE IF OBSERVER IS UNAVAILABLE */
const revealElements = document.querySelectorAll(
  ".intro-content, .stat, .work-heading, .project, .skill-item, .experience-content, .contact-content",
);

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealElements.forEach((element) => {
    element.classList.add("will-reveal");
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* SCROLL PROGRESS */
const scrollBar = document.createElement("div");
scrollBar.className = "scroll-progress";
scrollBar.setAttribute("aria-hidden", "true");
document.body.appendChild(scrollBar);

let scrollTicking = false;
function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollProgress);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollProgress();

/* HIRE NOTE */
const hirePopup = document.getElementById("hirePopup");
const hireClose = document.getElementById("hireClose");
let hireTimer;
if (!prefersReducedMotion.matches && !readSessionFlag("hirePopupDismissed")) {
  hireTimer = window.setTimeout(() => hirePopup.classList.add("show"), 3500);
  window.setTimeout(() => hirePopup.classList.remove("show"), 9500);
}
hireClose.addEventListener("click", () => {
  window.clearTimeout(hireTimer);
  hirePopup.classList.remove("show");
  saveSessionFlag("hirePopupDismissed", "true");
});
