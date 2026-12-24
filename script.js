const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  }
});

const yearElem = document.querySelector("#year");
if (yearElem) {
  yearElem.textContent = new Date().getFullYear();
}

document.querySelectorAll("[data-package]").forEach((link) => {
  link.addEventListener("click", () => {
    const interestSelect = document.querySelector("#interest");
    if (interestSelect) {
      interestSelect.value = link.dataset.package;
    }
  });
});

const inquiryForm = document.querySelector("#inquiry-form");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = `Talamanca Treks inquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${data.get("interest")}`,
      `Visiting: ${data.get("date") || "Not specified"}`,
      "",
      data.get("message") || "",
    ].join("\n");
    const mailto = `mailto:talamanca-treks@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector("#form-status").textContent = "Opening your email app with your inquiry…";
    window.location.href = mailto;
  });
}

/* ── Lightbox ── */
(function () {
  const lightbox = document.querySelector("#lightbox");
  if (!lightbox) return;

  const img = lightbox.querySelector(".lightbox-img");
  const counter = lightbox.querySelector(".lightbox-counter");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");

  let galleryItems = [];
  let currentIndex = 0;

  function getGalleryItems() {
    const pageGallery = document.querySelector(".gallery-grid");
    if (!pageGallery) return [];
    return Array.from(pageGallery.querySelectorAll(".gallery-item img"));
  }

  function show(index) {
    if (!galleryItems.length) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const src = galleryItems[currentIndex].getAttribute("src");
    const alt = galleryItems[currentIndex].getAttribute("alt") || "";
    img.src = src;
    img.alt = alt;
    counter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function next() { show(currentIndex + 1); }
  function prev() { show(currentIndex - 1); }

  // Click on gallery items
  const galleryGrid = document.querySelector(".gallery-grid");
  if (galleryGrid) galleryGrid.addEventListener("click", (e) => {
    const clickedImg = e.target.closest(".gallery-item img");
    if (!clickedImg) return;
    e.preventDefault();
    galleryItems = getGalleryItems();
    const idx = galleryItems.indexOf(clickedImg);
    show(idx >= 0 ? idx : 0);
  });

  // Close button
  closeBtn.addEventListener("click", close);

  // Click outside image to close
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  // Prev / Next buttons
  prevBtn.addEventListener("click", (e) => { e.stopPropagation(); prev(); });
  nextBtn.addEventListener("click", (e) => { e.stopPropagation(); next(); });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    switch (e.key) {
      case "Escape": close(); break;
      case "ArrowLeft": prev(); break;
      case "ArrowRight": next(); break;
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  });
  lightbox.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 60) {
      diff > 0 ? next() : prev();
    }
  });
})();
