const body = document.body;
const header = document.querySelector("[data-elevate]");
const nav = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");
const modal = document.querySelector("#enquiry-modal");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = lightbox.querySelector("img");
const form = document.querySelector("#enquiry-form");

function finishLoader() {
  window.setTimeout(() => body.classList.add("loaded"), 360);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", finishLoader, { once: true });
} else {
  finishLoader();
}

window.setTimeout(() => body.classList.add("loaded"), 1200);

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.documentElement.style.setProperty("--scroll", scrollY);
  header.classList.toggle("scrolled", scrollY > 18);
});

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = Number(el.dataset.counter);
      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN");
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll("[data-counter]").forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
    item.style.transform = `translate(${x}px, ${y}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

const successTabs = Array.from(document.querySelectorAll(".success-tab"));
const successPanels = Array.from(document.querySelectorAll(".success-panel"));

successTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.success;

    successTabs.forEach((item) => item.classList.toggle("active", item === tab));
    successPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
  });
});

let testimonialIndex = 0;
const testimonials = Array.from(document.querySelectorAll(".testimonial"));

window.setInterval(() => {
  testimonials[testimonialIndex].classList.remove("active");
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  testimonials[testimonialIndex].classList.add("active");
}, 3700);

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-enquiry]").forEach((button) => {
  button.addEventListener("click", openModal);
});

document.querySelector(".close-modal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.querySelector("[data-focus-form]").addEventListener("click", () => {
  closeModal();
  document.querySelector("#admission").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => form.querySelector("input").focus(), 500);
});

document.querySelectorAll("[data-lightbox]").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImg.src = item.dataset.lightbox;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}

lightbox.querySelector("button").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello NIMES, I want admission counseling.",
    `Student: ${data.get("student")}`,
    `Parent: ${data.get("parent")}`,
    `Phone: ${data.get("phone")}`,
    `Class: ${data.get("class")}`,
    `Message: ${data.get("message") || "Please share admission details."}`
  ].join("\n");

  window.location.href = `https://wa.me/917840000335?text=${encodeURIComponent(message)}`;
});

window.setTimeout(() => {
  const previewMode = new URLSearchParams(window.location.search).has("preview");
  if (!previewMode && !sessionStorage.getItem("nimesAdmissionPrompt")) {
    openModal();
    sessionStorage.setItem("nimesAdmissionPrompt", "shown");
  }
}, 12000);
