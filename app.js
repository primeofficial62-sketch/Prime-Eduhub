(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelector("#year").textContent = new Date().getFullYear();

  // Installable app support (Progressive Web App).
  let deferredInstallPrompt = null;
  const installButton = document.createElement("button");
  installButton.type = "button";
  installButton.className = "pwa-install-button";
  installButton.textContent = "Install PRIME EDUHUB";
  installButton.hidden = true;
  installButton.setAttribute("aria-label", "Install PRIME EDUHUB on this device");
  document.querySelector(".site-header")?.appendChild(installButton);

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    installButton.hidden = true;
    deferredInstallPrompt = null;
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // The site remains fully usable if offline support is unavailable.
      });
    });
  }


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
    ".section-intro,.exam-card,.practice-copy,.quiz-preview,.progress-copy,.progress-board,.learning-card,.resource-layout>div,.opportunity-layout>div,.course-preview-card,.opportunity-card,.student-stories-layout>div,.story-invite,.community-art,.community-copy,.cta-inner"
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

  // Small, self-contained CBT demo: no account or backend required.
  const demoQuestions = [
    { subject:"BIOLOGY · CELL STRUCTURE", question:"Which structure is primarily responsible for energy production in a cell?", answers:["Ribosome","Mitochondrion","Golgi apparatus","Nucleus"], correct:1, explanation:"The mitochondrion is the main site of aerobic respiration and ATP production in most eukaryotic cells." },
    { subject:"MATHEMATICS · ALGEBRA", question:"If 3x + 5 = 20, what is the value of x?", answers:["3","5","8","15"], correct:1, explanation:"Subtract 5 from both sides to get 3x = 15, then divide by 3. Therefore, x = 5." },
    { subject:"ENGLISH · GRAMMAR", question:"Choose the word that is closest in meaning to “brief”.", answers:["Lengthy","Concise","Unclear","Distant"], correct:1, explanation:"“Concise” means brief and expressed using only the words needed." }
  ];
  const demo = document.querySelector("#cbt-demo");
  if (demo) {
    let questionIndex = 0, score = 0, answered = false;
    const subject = demo.querySelector(".demo-subject");
    const question = demo.querySelector(".demo-question");
    const answers = [...demo.querySelectorAll(".demo-answer")];
    const feedback = demo.querySelector(".demo-feedback");
    const counter = demo.querySelector(".demo-counter");
    const scoreLabel = demo.querySelector(".demo-score");
    const next = demo.querySelector(".demo-next");
    const progress = demo.querySelector(".demo-progress-fill");
    const renderQuestion = () => {
      const item = demoQuestions[questionIndex];
      answered = false;
      subject.textContent = item.subject;
      question.textContent = item.question;
      counter.textContent = "QUESTION " + String(questionIndex + 1).padStart(2,"0") + " / " + demoQuestions.length;
      progress.style.width = ((questionIndex + 1) / demoQuestions.length * 100) + "%";
      feedback.textContent = "Choose an answer to see instant feedback.";
      feedback.className = "demo-feedback";
      next.disabled = true;
      next.innerHTML = questionIndex === demoQuestions.length - 1 ? "See my result →" : "Next question →";
      answers.forEach((button,index) => {
        button.disabled = false;
        button.classList.remove("correct","incorrect");
        button.querySelector("b").textContent = String.fromCharCode(65 + index);
        button.querySelector("span").textContent = item.answers[index];
      });
      scoreLabel.textContent = "Score: " + score + " / " + demoQuestions.length;
    };
    answers.forEach((button,index) => button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const item = demoQuestions[questionIndex];
      const correct = index === item.correct;
      if (correct) score++;
      answers.forEach((option,i) => {
        option.disabled = true;
        if (i === item.correct) option.classList.add("correct");
        else if (i === index) option.classList.add("incorrect");
      });
      feedback.textContent = (correct ? "Correct. " : "Not quite. ") + item.explanation;
      feedback.classList.add(correct ? "is-correct" : "is-wrong");
      scoreLabel.textContent = "Score: " + score + " / " + demoQuestions.length;
      next.disabled = false;
    }));
    let finished = false;
    next.addEventListener("click", () => {
      if (finished) {
        finished = false;
        questionIndex = 0;
        score = 0;
        answers.forEach(button => button.hidden = false);
        renderQuestion();
        return;
      }
      if (!answered) return;
      if (questionIndex < demoQuestions.length - 1) {
        questionIndex++;
        renderQuestion();
      } else {
        finished = true;
        subject.textContent = "YOUR SAMPLE RESULT";
        counter.textContent = "DEMO COMPLETE";
        question.textContent = "You scored " + score + " out of " + demoQuestions.length + ".";
        answers.forEach(button => button.hidden = true);
        feedback.textContent = score === 3 ? "Excellent work. Keep that momentum going!" : "Every attempt is a chance to improve. Review the explanations and try again.";
        feedback.className = "demo-feedback is-correct";
        next.disabled = false;
        next.textContent = "Try again ↻";
      }
    });
    renderQuestion();
  }

})();