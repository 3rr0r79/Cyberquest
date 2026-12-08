
/* ======================================
   1. ANIMACIONES AL DESPLAZARSE
====================================== */

const revealElements = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;

        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element, index) => {
  element.dataset.delay = (index % 3) * 100;
  revealObserver.observe(element);
});


/* ======================================
   2. EFECTO 3D EN LAS TARJETAS
====================================== */

const tiltCards = document.querySelectorAll("[data-tilt]");

const supportsHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (supportsHover) {
  tiltCards.forEach((card) => {

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

  });
}


/* ======================================
   3. EFECTO DE BRILLO EN LOS BOTONES
====================================== */

const glowButtons = document.querySelectorAll(".btn-primary");

glowButtons.forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    button.style.setProperty("--mouse-x", `${x}px`);
    button.style.setProperty("--mouse-y", `${y}px`);
  });
});


/* ======================================
   4. BARRA DE PROGRESO DE DESPLAZAMIENTO
====================================== */

const scrollProgress = document.querySelector(".scroll-progress");

function updateScrollProgress() {
  if (!scrollProgress) return;

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

  scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});

updateScrollProgress();
