// Texte beim Scrollen von unten einfliegen lassen (wie auf der alten Website)
const revealTargets = document.querySelectorAll(
  ".claim .container > *, .usp li, .section-head > *, .enjoy-photo, .enjoy-text > *, " +
  ".about-logo, .about-text > *, .slider, .menu-cat, .menu-item, .menu-note, .menu-logo, " +
  ".catering-inner > *, .contact-card, .contact-sign"
);
if ("IntersectionObserver" in window && revealTargets.length) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("is-visible");
      observer.unobserve(el);
      // danach aufräumen, damit Hover-Effekte wieder ohne Verzögerung laufen
      el.addEventListener("transitionend", () => {
        el.classList.remove("reveal", "is-visible");
        el.style.transitionDelay = "";
      }, { once: true });
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  revealTargets.forEach((el) => {
    // Geschwister leicht nacheinander starten lassen
    const index = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.transitionDelay = Math.min(index, 4) * 0.12 + "s";
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// Mobile Navigation ein-/ausklappen
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("main-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

// Menü nach Klick auf einen Link schließen
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  })
);

// Essensfotos: sobald eine Datei unter assets/img/essen/ liegt, ersetzt sie den Platzhalter
document.querySelectorAll(".slide img").forEach((img) => {
  const show = () => img.naturalWidth > 0 && img.parentElement.classList.add("has-photo");
  if (img.complete) show();
  else img.addEventListener("load", show);
});

// Slider: wechselt automatisch zwischen den Fotos, lässt sich auch wischen
const track = document.querySelector(".slider-track");
if (track) {
  const dots = document.querySelectorAll(".slider-dots button");
  const slides = track.children;
  let current = 0;
  let timer;

  const goTo = (i) => {
    current = (i + slides.length) % slides.length;
    track.scrollTo({ left: current * track.clientWidth });
  };

  track.addEventListener("scroll", () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, n) => d.classList.toggle("active", n === i));
    current = i;
  }, { passive: true });

  dots.forEach((dot, n) => dot.addEventListener("click", () => { goTo(n); restart(); }));

  const restart = () => {
    clearInterval(timer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => goTo(current + 1), 4000);
    }
  };
  track.addEventListener("pointerdown", restart);
  track.addEventListener("touchstart", restart, { passive: true });
  restart();
}

// Aktuelles Jahr im Footer
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
