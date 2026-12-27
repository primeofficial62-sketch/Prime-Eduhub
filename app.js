(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelector("#year").textContent = new Date().getFullYear();

  const closeMenu = () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  };

  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", event => {
    if (nav?.classList.contains("open") && !nav.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1500&q=85",
      kicker: "LEARN WITH PURPOSE",
      title: "Big goals begin<br>with small steps."
    },
    {
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1500&q=85",
      kicker: "PREPARE WITH CONFIDENCE",
      title: "Every practice session<br>moves you forward."
    },
    {
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=85",
      kicker: "MAKE YOUR NEXT MOVE",
      title: "Your future is worth<br>preparing for."
    }
  ];

  let currentSlide = 0;
  let sliderTimer = null;
  const heroVisual = document.querySelector(".hero-visual");
  const heroImage = document.querySelector(".hero-image");
  const kicker = document.querySelector(".caption-kicker");
  const caption = document.querySelector(".hero-caption strong");
  const slideCount = document.querySelector(".slide-count");

  const showSlide = index => {
    currentSlide = (index + slides.length) % slides.length;
    const slide = slides[currentSlide];
    if (!heroImage || !kicker || !caption || !slideCount) return;
    heroImage.style.opacity = reducedMotion ? "1" : ".25";
    window.setTimeout(() => {
      heroImage.style.backgroundImage = "url('" + slide.image + "')";
      kicker.textContent = slide.kicker;
      caption.innerHTML = slide.title;
      slideCount.innerHTML = String(currentSlide + 1).padStart(2, "0") + " <i>/</i> 03";
      heroImage.style.opacity = "1";
    }, reducedMotion ? 0 : 160);
  };

  const stopSlider = () => {
    if (sliderTimer) window.clearInterval(sliderTimer);
    sliderTimer = null;
  };
  const startSlider = () => {
    stopSlider();
    if (!reducedMotion && !document.hidden) {
      sliderTimer = window.setInterval(() => showSlide(currentSlide + 1), 6500);
    }
  };

  document.querySelector(".slide-prev")?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startSlider();
  });
  document.querySelector(".slide-next")?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startSlider();
  });
  heroVisual?.addEventListener("mouseenter", stopSlider);
  heroVisual?.addEventListener("mouseleave", startSlider);
  heroVisual?.addEventListener("focusin", stopSlider);
  heroVisual?.addEventListener("focusout", startSlider);
  document.addEventListener("visibilitychange", () => document.hidden ? stopSlider() : startSlider());
  startSlider();

  const revealTargets = document.querySelectorAll(
    ".section-intro,.exam-card,.practice-copy,.quiz-preview,.progress-copy,.progress-board,.learning-card,.resource-layout>div,.opportunity-layout>div,.community-art,.community-copy,.cta-inner"
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (index % 3) element.classList.add("reveal-delay-" + (index % 3));
  });

  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(element => revealObserver.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }

  const sectionLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = sectionLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }
})();