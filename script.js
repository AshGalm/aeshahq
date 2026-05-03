/* ============================================================
   AESHAH QALMOUZ — PORTFOLIO SCRIPT
   Pure Vanilla JavaScript — No frameworks or libraries required
============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     THEME TOGGLE
  ---------------------------------------------------------- */
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function getStoredTheme() {
    return localStorage.getItem("theme") || "light";
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  applyTheme(getStoredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = html.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ----------------------------------------------------------
     PROGRESS BAR
  ---------------------------------------------------------- */
  const progressBar = document.getElementById("progressBar");

  function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = pct + "%";
    }
  }

  /* ----------------------------------------------------------
     NAVBAR SCROLL STATE
  ---------------------------------------------------------- */
  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  /* ----------------------------------------------------------
     ACTIVE NAV LINK (IntersectionObserver)
  ---------------------------------------------------------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionIds = Array.from(navLinks).map(function (link) {
    return link.getAttribute("data-section");
  });

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-section") === id) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sectionIds.forEach(function (id) {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ----------------------------------------------------------
     HAMBURGER MOBILE MENU
  ---------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", function () {
      const isOpen = mobileMenu.classList.toggle("open");
      hamburger.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", isOpen.toString());
    });

    mobileMenu.querySelectorAll(".mobile-link").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        hamburger.classList.remove("open");
      });
    });
  }

  /* ----------------------------------------------------------
     SCROLL REVEAL (IntersectionObserver)
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ----------------------------------------------------------
     SMOOTH SCROLL (for older browsers fallback)
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const offset = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--nav-height"
          ) || "68",
          10
        );
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

  /* ----------------------------------------------------------
     CONTACT FORM (demo — mailto fallback)
  ---------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = contactForm.querySelector("#name").value.trim();
      const email = contactForm.querySelector("#email").value.trim();
      const message = contactForm.querySelector("#message").value.trim();

      if (!name || !email || !message) {
        showNote("Please fill in all fields.", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showNote("Please enter a valid email address.", "error");
        return;
      }

      /* Open native email client with pre-filled message */
      const subject = encodeURIComponent("Portfolio Contact from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
      );
      window.location.href =
        "mailto:galmouz.ash@gmail.com?subject=" + subject + "&body=" + body;

      showNote("Opening your email client...", "success");
      contactForm.reset();
    });
  }

  function showNote(msg, type) {
    if (!formNote) return;
    formNote.textContent = msg;
    formNote.className = "form-note " + type;
    setTimeout(function () {
      formNote.textContent = "";
      formNote.className = "form-note";
    }, 4000);
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  /* ----------------------------------------------------------
     SCROLL EVENT (throttled)
  ---------------------------------------------------------- */
  let scrollTicking = false;

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        updateProgressBar();
        updateNavbar();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  /* Initial calls */
  updateProgressBar();
  updateNavbar();

})();
