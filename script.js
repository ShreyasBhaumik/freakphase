
/* =========================================
   FREAKPHASE// — INTERACTION ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ---------------------------------------
  // 1. LIVE CLOCK
  // ---------------------------------------

  const clock = document.querySelector("#clock");

  function updateClock() {
    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);


  // ---------------------------------------
  // 2. AUTOMATIC COPYRIGHT YEAR
  // ---------------------------------------

  const copyright = document.querySelector("footer > small span");

  if (copyright) {
    copyright.textContent = `© ${new Date().getFullYear()} SHREYAS`;
  }


  // ---------------------------------------
  // 3. ACTIVE NAVIGATION
  // ---------------------------------------

  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll(
    "main section[id], main div[id]"
  );

  function updateNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;

      if (window.scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateNavigation, {
    passive: true
  });

  updateNavigation();


  // ---------------------------------------
  // 4. SMOOTH INTERNAL NAVIGATION
  // ---------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth",
        block: "start"
      });

      history.replaceState(null, "", targetId);
    });
  });


  // ---------------------------------------
  // 5. PROJECT CARD INTERACTIONS
  // ---------------------------------------

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("card-hover");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("card-hover");
    });
  });


  // ---------------------------------------
  // 6. RANDOM TERMINAL MESSAGES
  // ---------------------------------------

  const terminal = document.querySelector(".termtext");

  const terminalMessages = [
    "the universe is under no obligation to make sense.",
    "everything is connected. probably.",
    "stay curious. keep questioning.",
    "there is always another way to look at it.",
    "ideas are cheap. curiosity is priceless."
  ];

  if (terminal) {
    const message = document.createElement("p");

    message.className = "dim terminal-message";

    message.textContent = `// ${terminalMessages[
      Math.floor(Math.random() * terminalMessages.length)
    ]}`;

    terminal.appendChild(message);
  }


  // ---------------------------------------
  // 7. GUESTBOOK EMAIL LINK
  // ---------------------------------------

  const guestbookLink = document.querySelector(
    '.guestbook a[href^="mailto:"]'
  );

  if (guestbookLink) {
    guestbookLink.addEventListener("click", () => {
      console.info("Opening the freakphase// guestbook.");
    });
  }


  // ---------------------------------------
  // 8. IMAGE / LINK SAFETY
  // ---------------------------------------

  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
  });


  // ---------------------------------------
  // 9. CONSOLE MESSAGE
  // ---------------------------------------

  console.log(
    "%c freakphase// ",
    "background:#171715;color:#e34b3e;font-size:20px;padding:8px 12px;font-family:monospace;"
  );

  console.log(
    "%cWelcome, fellow internet wanderer.",
    "color:#e34b3e;font-size:12px;font-family:monospace;"
  );

  console.log(
    "An independent corner of the internet. Built with curiosity."
  );

});
