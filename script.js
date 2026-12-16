/* MOBILE MENU */
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

/* SCROLL REVEAL + ACTIVE NAVIGATION */
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(section => sectionObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach(item => item.classList.add("visible"));
}

/* PROJECT CATEGORY FILTER */
const projectFilters = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".universe-card");

projectFilters.forEach(button => {
  button.addEventListener("click", () => {
    projectFilters.forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    projectCards.forEach(card => {
      const category = card.dataset.category;
      card.classList.toggle("hide", selected !== "all" && selected !== category);
    });
  });
});

/* 3D MOUSE TILT */
projectCards.forEach(card => {
  card.addEventListener("mousemove", event => {
    if (window.innerWidth < 768) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = (x - rect.width / 2) / 35;
    const rotateX = (rect.height / 2 - y) / 35;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
