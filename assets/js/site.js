const body = document.body;
const page = body.dataset.page || "";
const header = document.querySelector(".site-header");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelectorAll("[data-nav]");
const yearNodes = document.querySelectorAll("[data-year]");

navLinks.forEach((link) => {
  if (link.dataset.nav === page) {
    link.classList.add("is-current");
    link.setAttribute("aria-current", "page");
  }
});

yearNodes.forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    body.classList.toggle("nav-open");
    navToggle.setAttribute(
      "aria-expanded",
      body.classList.contains("nav-open") ? "true" : "false",
    );
  });
}

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  });
});

const updateHeader = () => {
  if (!header) return;
  if (window.scrollY > 18) header.classList.add("is-scrolled");
  else header.classList.remove("is-scrolled");
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealNodes = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}
