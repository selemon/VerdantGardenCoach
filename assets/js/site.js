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

const journeyStepLabels = {
  1: "Spot",
  2: "Design",
  3: "Build",
  4: "Plant",
  5: "Care",
  6: "Harvest",
  7: "Next season",
};

const setJourneyStep = (node) => {
  const step = Number(node.dataset.journeyNode);
  const panel = node.closest(".journey-rail-panel");
  if (!panel || !step) return;

  panel.dataset.activeStep = String(step);
  const input = node.querySelector(".journey-step-control");
  if (input) input.checked = true;

  panel.querySelectorAll("[data-journey-node]").forEach((stepNode) => {
    stepNode.removeAttribute("aria-current");
  });
  node.setAttribute("aria-current", "step");

  const activePreview = panel.querySelector(`.step-${step}`);
  panel.querySelectorAll(".journey-preview").forEach((preview) => {
    preview.setAttribute("aria-hidden", preview === activePreview ? "false" : "true");
  });

  const core = panel.querySelector("[data-core-current]");
  if (core) {
    core.style.animation = "none";
    window.requestAnimationFrame(() => {
      core.style.animation = "";
    });
  }

  panel.querySelectorAll(".mini-rail i").forEach((dot, index) => {
    dot.classList.toggle("active", index === step - 1);
  });
};

document.querySelectorAll(".journey-rail-panel").forEach((panel) => {
  const checkedInput = panel.querySelector(".journey-step-control:checked");
  const activeNode = checkedInput?.closest("[data-journey-node]") || panel.querySelector("[data-journey-node]");
  if (activeNode) setJourneyStep(activeNode);
});

document.addEventListener("change", (event) => {
  if (!event.target.matches(".journey-step-control")) return;
  setJourneyStep(event.target.closest("[data-journey-node]"));
});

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
