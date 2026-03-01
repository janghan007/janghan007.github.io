(function () {
  "use strict";

  var header = document.querySelector(".header");
  var menuToggle = document.getElementById("menuToggle");
  var menu = document.querySelector(".menu");
  var menuLinks = document.querySelectorAll(".menu a");

  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll);
  onScroll();

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
      menu.classList.toggle("open");
      var isOpen = menu.classList.contains("open");
      menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu) {
        menu.classList.remove("open");
      }
      if (menuToggle) {
        menuToggle.setAttribute("aria-label", "메뉴 열기");
        menuToggle.textContent = "☰";
      }
    });
  });

  var sections = document.querySelectorAll(".section, .card, .timeline li, .quote");
  var observerOptions = {
    root: null,
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.1
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  sections.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(15px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
})();
