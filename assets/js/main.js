(function () {
  "use strict";

  const root = document.documentElement;
  const config = window.YOHAN_SITE || {};
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const themeKey = "yohan-web-theme";
  const languageKey = "yohan-web-language";

  function getSavedValue(key) {
    try {
      return localStorage.getItem(key);
    } catch (_error) {
      return null;
    }
  }

  function saveValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_error) {
      // La página sigue funcionando aunque el navegador bloquee localStorage.
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    const nextTheme = theme === "dark" ? "light" : "dark";
    button.textContent = theme === "dark" ? "☀" : "☾";
    button.setAttribute(
      "aria-label",
      nextTheme === "dark" ? "Activar tema oscuro" : "Activar tema claro"
    );
    button.title = button.getAttribute("aria-label");
  }

  function initializeTheme() {
    const saved = getSavedValue(themeKey);
    const theme = saved === "light" || saved === "dark"
      ? saved
      : (prefersDark.matches ? "dark" : "light");
    applyTheme(theme);

    document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      saveValue(themeKey, next);
      applyTheme(next);
    });
  }

  function applyLanguage(language) {
    const lang = language === "en" ? "en" : "es";
    root.lang = lang;
    root.dataset.language = lang;

    document.querySelectorAll("[data-es][data-en]").forEach((element) => {
      element.textContent = element.dataset[lang] || element.textContent;
    });

    document.querySelectorAll("[data-aria-es][data-aria-en]").forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`aria${lang === "es" ? "Es" : "En"}`]);
    });

    document.querySelectorAll("[data-alt-es][data-alt-en]").forEach((image) => {
      image.alt = image.dataset[`alt${lang === "es" ? "Es" : "En"}`];
    });

    const languageButton = document.querySelector("[data-language-toggle]");
    if (languageButton) {
      languageButton.textContent = lang === "es" ? "EN" : "ES";
      languageButton.setAttribute(
        "aria-label",
        lang === "es" ? "Read this site in English" : "Leer este sitio en español"
      );
      languageButton.title = languageButton.getAttribute("aria-label");
    }

    updateUnavailableLabels(lang);
  }

  function initializeLanguage() {
    const saved = getSavedValue(languageKey);
    const language = saved === "en" ? "en" : "es";
    applyLanguage(language);

    document.querySelector("[data-language-toggle]")?.addEventListener("click", () => {
      const next = root.dataset.language === "es" ? "en" : "es";
      saveValue(languageKey, next);
      applyLanguage(next);
    });
  }

  function updateUnavailableLabels(language) {
    document.querySelectorAll("[data-unavailable='true']").forEach((element) => {
      const value = language === "en" ? element.dataset.missingEn : element.dataset.missingEs;
      if (value) element.textContent = value;
    });
  }

  function initializeNavigation() {
    const currentPage = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === currentPage) {
        link.setAttribute("aria-current", "page");
      }
    });

    document.querySelectorAll("a[target='_blank']").forEach((link) => {
      link.rel = "noopener noreferrer";
    });
  }

  function initializeRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -5%" }
    );

    elements.forEach((element) => observer.observe(element));
  }

  function initializeBackToTop() {
    const button = document.querySelector("[data-back-to-top]");
    if (!button) return;

    const update = () => button.classList.toggle("is-visible", window.scrollY > 600);
    window.addEventListener("scroll", update, { passive: true });
    update();

    button.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    });
  }

  function initializeProjectFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-filter]");
      const targetSelector = group.dataset.filterTarget;
      const cards = document.querySelectorAll(targetSelector || "[data-category]");

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const filter = button.dataset.filter;
          buttons.forEach((item) => item.classList.toggle("is-active", item === button));
          cards.forEach((card) => {
            const categories = (card.dataset.category || "").split(" ");
            card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
          });
        });
      });
    });
  }

  function initializeCarousels() {
    document.querySelectorAll("[data-carousel]").forEach((carousel) => {
      const track = carousel.querySelector(".carousel-track");
      const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
      const previous = carousel.querySelector("[data-carousel-previous]");
      const next = carousel.querySelector("[data-carousel-next]");
      let index = 0;
      let timer = null;

      if (carousel.classList.contains("carousel--horizontal")) {
        let scrollFrame = null;

        const stop = () => {
          if (timer) window.clearInterval(timer);
          timer = null;
        };

        const updateControls = () => {
          carousel.setAttribute("data-slide", String(index + 1));
          if (previous) previous.disabled = index === 0;
          if (next) next.disabled = index === slides.length - 1;
        };

        const findNearestSlide = () => {
          const maximumScroll = track.scrollWidth - track.clientWidth;
          if (track.scrollLeft <= 2) {
            index = 0;
            updateControls();
            return;
          }
          if (track.scrollLeft >= maximumScroll - 2) {
            index = slides.length - 1;
            updateControls();
            return;
          }

          const viewportCenter = track.scrollLeft + (track.clientWidth / 2);
          let nearestIndex = 0;
          let nearestDistance = Number.POSITIVE_INFINITY;

          slides.forEach((slide, slideIndex) => {
            const slideCenter = slide.offsetLeft + (slide.offsetWidth / 2);
            const distance = Math.abs(slideCenter - viewportCenter);
            if (distance < nearestDistance) {
              nearestDistance = distance;
              nearestIndex = slideIndex;
            }
          });

          index = nearestIndex;
          updateControls();
        };

        const goTo = (newIndex) => {
          index = Math.max(0, Math.min(newIndex, slides.length - 1));
          const slide = slides[index];
          const left = slide.offsetLeft - ((track.clientWidth - slide.offsetWidth) / 2);
          track.scrollTo({
            left,
            behavior: prefersReducedMotion.matches ? "auto" : "smooth"
          });
          updateControls();
        };

        const start = () => {
          if (prefersReducedMotion.matches || slides.length < 2) return;
          stop();
          timer = window.setInterval(() => {
            findNearestSlide();
            goTo(index === slides.length - 1 ? 0 : index + 1);
          }, 10000);
        };

        previous?.addEventListener("click", () => {
          findNearestSlide();
          goTo(index - 1);
          start();
        });
        next?.addEventListener("click", () => {
          findNearestSlide();
          goTo(index + 1);
          start();
        });
        track.addEventListener("keydown", (event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          findNearestSlide();
          goTo(index + (event.key === "ArrowRight" ? 1 : -1));
          start();
        });
        track.addEventListener("scroll", () => {
          if (scrollFrame) return;
          scrollFrame = window.requestAnimationFrame(() => {
            findNearestSlide();
            scrollFrame = null;
          });
        }, { passive: true });

        carousel.addEventListener("mouseenter", stop);
        carousel.addEventListener("mouseleave", start);
        carousel.addEventListener("focusin", stop);
        carousel.addEventListener("focusout", start);

        updateControls();
        start();
        return;
      }

      const render = () => {
        track.style.transform = `translateX(-${index * 100}%)`;
        carousel.setAttribute("data-slide", String(index + 1));
      };

      const goTo = (newIndex) => {
        index = (newIndex + slides.length) % slides.length;
        render();
      };

      const stop = () => {
        if (timer) window.clearInterval(timer);
        timer = null;
      };

      const start = () => {
        if (prefersReducedMotion.matches || slides.length < 2) return;
        stop();
        timer = window.setInterval(() => goTo(index + 1), 6000);
      };

      previous?.addEventListener("click", () => {
        goTo(index - 1);
        start();
      });
      next?.addEventListener("click", () => {
        goTo(index + 1);
        start();
      });
      carousel.addEventListener("mouseenter", stop);
      carousel.addEventListener("mouseleave", start);
      carousel.addEventListener("focusin", stop);
      carousel.addEventListener("focusout", start);
      render();
      start();
    });
  }

  function initializeDocuments() {
    const documents = config.documents || {};
    document.querySelectorAll("[data-document]").forEach((link) => {
      const path = documents[link.dataset.document];
      if (path) {
        link.href = path;
        link.removeAttribute("aria-disabled");
        return;
      }

      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.dataset.unavailable = "true";
    });

    document.querySelectorAll("[data-form-link]").forEach((link) => {
      if (config.externalForm) {
        link.href = config.externalForm;
        link.removeAttribute("aria-disabled");
      } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        link.dataset.unavailable = "true";
      }
    });
  }

  function initializeWhatsAppLinks() {
    const phone = config.whatsapp || "50660745291";
    document.querySelectorAll("[data-whatsapp-message]").forEach((link) => {
      const messageEs = link.dataset.whatsappMessage;
      const messageEn = link.dataset.whatsappMessageEn || messageEs;
      const message = root.dataset.language === "en" ? messageEn : messageEs;
      link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      link.addEventListener("click", () => {
        const currentMessage = root.dataset.language === "en" ? messageEn : messageEs;
        link.href = `https://wa.me/${phone}?text=${encodeURIComponent(currentMessage)}`;
      });
    });
  }

  async function initializeGitHubStat() {
    const targets = document.querySelectorAll("[data-github-repos]");
    if (!targets.length) return;

    try {
      const response = await fetch("https://api.github.com/users/ElYohanMR", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) throw new Error("GitHub unavailable");
      const profile = await response.json();
      targets.forEach((target) => {
        target.textContent = String(profile.public_repos ?? 0);
      });
    } catch (_error) {
      targets.forEach((target) => {
        target.textContent = "—";
      });
    }
  }

  function initializeFooterYear() {
    document.querySelectorAll("[data-current-year]").forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  function hideLoader() {
    const loader = document.querySelector("[data-loader]");
    if (!loader) return;
    window.setTimeout(() => loader.classList.add("is-hidden"), 180);
  }

  initializeTheme();
  initializeDocuments();
  initializeLanguage();
  initializeNavigation();
  initializeRevealAnimations();
  initializeBackToTop();
  initializeProjectFilters();
  initializeCarousels();
  initializeWhatsAppLinks();
  initializeGitHubStat();
  initializeFooterYear();

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }
})();
