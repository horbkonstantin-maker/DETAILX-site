document.addEventListener("DOMContentLoaded", () => {
  // Мобильное меню
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("open");
      menuToggle.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
      });
    });
  }

  // Анимация появления блоков
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("active"));
  }

  // Демонстрационная форма
  const contactForm = document.querySelector("#contactForm");
  const formMessage = document.querySelector(".form-message");

  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      formMessage.textContent =
        "Это демонстрационная форма. Отправка заявок пока не подключена.";

      contactForm.reset();
    });
  }
});