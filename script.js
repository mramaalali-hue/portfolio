/* =====================================================
   VARIABLES
===================================================== */

const body = document.body;
const html = document.documentElement;

/* =====================================================
   MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

menuBtn.addEventListener("click", () => {
  menuOverlay.classList.add("open");
  body.classList.add("menu-open");
});

closeMenu.addEventListener("click", closeMenuFunction);

document.querySelectorAll(".menu-content nav a").forEach((link) => {
  link.addEventListener("click", closeMenuFunction);
});

function closeMenuFunction() {
  menuOverlay.classList.remove("open");
  body.classList.remove("menu-open");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenuFunction();
  }
});

/* =====================================================
   LANGUAGE
===================================================== */

const languageBtn = document.getElementById("languageBtn");

let language = localStorage.getItem("language") || "ar";

function setLanguage(lang) {
  language = lang;

  html.lang = lang;

  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });

  languageBtn.textContent = lang === "ar" ? "EN" : "AR";

  localStorage.setItem("language", lang);
}

setLanguage(language);

languageBtn.addEventListener("click", () => {
  setLanguage(language === "ar" ? "en" : "ar");
});

/* =====================================================
   DARK / LIGHT
===================================================== */

const themeBtn = document.getElementById("themeBtn");

let theme = localStorage.getItem("theme") || "light";

if (theme === "dark") {
  body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  theme = body.classList.contains("dark") ? "dark" : "light";

  localStorage.setItem("theme", theme);
});

/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursor = document.querySelector(".cursor");

const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  cursor.style.left = `${mouseX}px`;

  cursor.style.top = `${mouseY}px`;
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;

  ringY += (mouseY - ringY) * 0.15;

  cursorRing.style.left = `${ringX}px`;

  cursorRing.style.top = `${ringY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

/* Cursor interaction */

document.querySelectorAll("a, button, .project-card").forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursorRing.classList.add("big");
  });

  element.addEventListener("mouseleave", () => {
    cursorRing.classList.remove("big");
  });
});

/* =====================================================
   HERO PARALLAX
===================================================== */

const shapes = document.querySelectorAll(".shape");

const orb = document.querySelector(".hero-orb");

document.addEventListener("mousemove", (event) => {
  const x = event.clientX / window.innerWidth - 0.5;

  const y = event.clientY / window.innerHeight - 0.5;

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 20;

    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });

  orb.style.transform = `translate(${x * -40}px, ${y * -40}px)`;
});

/* =====================================================
   PROJECT MOUSE MOVEMENT
===================================================== */

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;

    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 35;

    const rotateY = (x - centerX) / 35;

    card.style.transform = `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(.985)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });
});

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(
  ".intro-content, .stat, .work-heading, .project, .skill-item, .experience-content, .contact-content",
);

revealElements.forEach((element) => {
  element.style.opacity = "0";

  element.style.transform = "translateY(70px)";

  element.style.transition =
    "opacity .9s ease, transform .9s cubic-bezier(.2,.8,.2,1)";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";

        entry.target.style.transform = "translateY(0)";

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

/* =====================================================
   SCROLL PROGRESS
===================================================== */

const scrollBar = document.createElement("div");

scrollBar.style.position = "fixed";
scrollBar.style.top = "0";
scrollBar.style.left = "0";
scrollBar.style.height = "3px";
scrollBar.style.width = "0";
scrollBar.style.background = "#66734d";
scrollBar.style.zIndex = "9999";

document.body.appendChild(scrollBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const documentHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = (scrollTop / documentHeight) * 100;

  scrollBar.style.width = `${percentage}%`;
});

/* =====================================================
   MARQUEE SPEED
===================================================== */

const marquee = document.querySelector(".marquee");

window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  marquee.style.transform = `translateX(${-(scroll * 0.12) % 500}px)`;
});

const hirePopup = document.getElementById("hirePopup");
const hireClose = document.getElementById("hireClose");

setTimeout(() => {
  hirePopup.classList.add("show");
}, 1500);

setTimeout(() => {
  hirePopup.classList.remove("show");
}, 7000);

hireClose.addEventListener("click", () => {
  hirePopup.classList.remove("show");
});
