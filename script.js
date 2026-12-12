document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const floatingCta = document.querySelector(".floating-cta");
  const progress = document.querySelector(".page-progress");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("scrolled", scrollTop > 40);
    if (floatingCta) floatingCta.classList.toggle("visible", scrollTop > 450);
    if (progress) progress.style.width = `${maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    });
    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    }));
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("active"));
  }

  const serviceSelect = document.querySelector("#customerService");
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      if (serviceSelect) serviceSelect.value = link.dataset.service;
    });
  });

  // Галерея с просмотром изображений в полном размере
  const galleryCards = [...document.querySelectorAll(".work-card[data-full]")];
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  let activeImageIndex = 0;

  const showImage = index => {
    if (!galleryCards.length || !lightboxImage) return;
    activeImageIndex = (index + galleryCards.length) % galleryCards.length;
    const card = galleryCards[activeImageIndex];
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img")?.alt || "Фотография работы";
  };
  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  galleryCards.forEach((card, index) => card.addEventListener("click", () => {
    showImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }));
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => showImage(activeImageIndex - 1));
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => showImage(activeImageIndex + 1));
  lightbox?.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeImageIndex - 1);
    if (event.key === "ArrowRight") showImage(activeImageIndex + 1);
  });

  // Простая проверка телефона перед отправкой формы
  const form = document.querySelector("#contactForm");
  const phone = document.querySelector("#customerPhone");
  if (phone) {
    phone.addEventListener("input", () => {
      phone.setCustomValidity("");
    });
  }
  form?.addEventListener("submit", event => {
    if (phone) {
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10) {
        event.preventDefault();
        phone.setCustomValidity("Пожалуйста, укажите корректный номер телефона.");
        phone.reportValidity();
        return;
      }
    }
    const status = document.querySelector("#formStatus");
    if (status) status.textContent = "Отправляем заявку…";
  });
});
