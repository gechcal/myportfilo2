document.addEventListener("DOMContentLoaded", () => {
  const projectsCatalog = {
    ethiocalendar: {
      title: "EthioCalendar",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — UI, calendar logic, and app packaging",
      problem: "Providing an accessible Ethiopian calendar tool with clear dates and app-style usability.",
      tech: "Visual Studio Code, Web / App Packaging",
      highlights: "Ethiopian calendar dates, holidays, app-style workflow, live hosted version",
      summary:
        "Ethiopian calendar application built for date browsing, holiday reference, and convenient app-style use.",
      url: "https://gechcal.github.io/Ethio_calendar/"
    },
    calculator: {
      title: "Calculator",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — Calculation engine and app interface",
      problem: "Delivering quick, accurate mathematical calculations in a clean app layout.",
      tech: "Visual Studio Code, Web / App",
      highlights: "Responsive calculation interface, quick math operations, app-ready layout",
      summary:
        "Calculation tool designed for fast, accurate arithmetic and everyday calculations in a clean app interface.",
      url: "https://gechcal.github.io/mathcalcula/"
    },
    clock: {
      title: "Digital Clock",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — Real-time clock display and layout",
      problem: "Displaying live time clearly and consistently across screen sizes.",
      tech: "Visual Studio Code, Web / App",
      highlights: "Live digital time display, responsive layout, clean app presentation",
      summary:
        "Digital clock application engineered to display real-time time clearly across desktop and mobile viewports.",
      url: "https://gechcal.github.io/DigitalClock/"
    },
    neonracing: {
      title: "Neon Racing Game",
      badge: "Game / App",
      badgeClass: "badge-game",
      group: "Apps & Interactive Tools",
      role: "Game & App Developer — Gameplay loop, controls, and app build",
      problem: "Creating an engaging neon-styled racing game packaged as an interactive app.",
      tech: "Visual Studio Code, Interactive Game / App",
      highlights: "High-contrast neon visuals, racing gameplay loop, app build",
      summary:
        "Fast-paced neon-themed racing game and interactive app focused on responsiveness and visual clarity.",
      url: ""
    },
    marketprice: {
      title: "Local Market Price Information System",
      badge: "System & Database",
      badgeClass: "badge-sys",
      group: "Systems, Games & Market Platforms",
      role: "System & Database Developer — Application modules and relational storage",
      problem: "Organizing and tracking local market price information reliably instead of scattered notes.",
      tech: "Java NetBeans, MySQL, Oracle, Visual Studio Code",
      highlights: "Market price tracking, structured relational tables, Java NetBeans & SQL integration",
      summary:
        "Information system built to record, organize, and query local market price data using MySQL and Oracle databases alongside Java NetBeans.",
      url: ""
    },
    ludofriends: {
      title: "LudoFriends",
      badge: "Interactive Game",
      badgeClass: "badge-game",
      group: "Systems, Games & Market Platforms",
      role: "Developer — Game rules, turn flow, and interface design",
      problem: "Structuring turn-based Ludo gameplay rules and clear player state progression.",
      tech: "Visual Studio Code, Game Logic, Database",
      highlights: "Turn-based board mechanics, player flow, structured game state",
      summary:
        "Ludo game project focused on turn-based gameplay rules, board state management, and player interaction.",
      url: ""
    },
    habeshamoder: {
      title: "HabeshaModer Market",
      badge: "Market Platform",
      badgeClass: "badge-market",
      group: "Systems, Games & Market Platforms",
      role: "System Designer & Developer — Catalog structure and database support",
      problem: "Supporting modern and local market workflows with organized records and database storage.",
      tech: "Visual Studio Code, MySQL / Oracle, System Design",
      highlights: "Market workflows, product/catalog organization, database support",
      summary:
        "Market platform designed for modern and local commercial needs with organized records and database-backed structure.",
      url: ""
    }
  };

  // Typewriter role cycling
  const roles = [
    "Information Systems Student",
    "App & Web Tool Builder",
    "Java NetBeans & SQL Developer",
    "Game & Market System Creator"
  ];
  const typedRoleEl = document.getElementById("typedRole");
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function stepTypewriter() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      charIndex--;
      typedRoleEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(stepTypewriter, 260);
        return;
      }
      setTimeout(stepTypewriter, 45);
    } else {
      charIndex++;
      typedRoleEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(stepTypewriter, 1700);
        return;
      }
      setTimeout(stepTypewriter, 75);
    }
  }
  setTimeout(stepTypewriter, 1800);

  // Mobile nav toggle
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Project filtering & search
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");
  const searchBox = document.getElementById("projectSearch");
  const noResultsMsg = document.getElementById("noResultsMsg");
  const groupAppsTitle = document.getElementById("groupAppsTitle");
  const groupSystemsTitle = document.getElementById("groupSystemsTitle");
  let selectedFilter = "all";

  function updateProjectVisibility() {
    const query = (searchBox.value || "").trim().toLowerCase();
    let visibleApps = 0;
    let visibleSystems = 0;

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const content = card.textContent.toLowerCase();
      const categoryMatch = selectedFilter === "all" || category === selectedFilter;
      const searchMatch = !query || content.includes(query);
      const show = categoryMatch && searchMatch;

      card.classList.toggle("hidden", !show);
      if (show) {
        if (category === "apps") visibleApps++;
        if (category === "systems") visibleSystems++;
      }
    });

    groupAppsTitle.classList.toggle("hidden", visibleApps === 0);
    groupSystemsTitle.classList.toggle("hidden", visibleSystems === 0);
    noResultsMsg.hidden = (visibleApps + visibleSystems) > 0;
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedFilter = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      updateProjectVisibility();
    });
  });

  searchBox.addEventListener("input", updateProjectVisibility);

  // Dark / Light theme toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.textContent = isLight ? "Dark" : "Light";
  });

  // Modal logic
  const detailModal = document.getElementById("detailModal");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalProblem = document.getElementById("modalProblem");
  const modalRole = document.getElementById("modalRole");
  const modalGroup = document.getElementById("modalGroup");
  const modalTech = document.getElementById("modalTech");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLinks = document.getElementById("modalLinks");

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.openModal;
      const item = projectsCatalog[key];
      if (!item) return;

      modalBadge.className = `badge-pill ${item.badgeClass}`;
      modalBadge.textContent = item.badge;
      modalTitle.textContent = item.title;
      modalSummary.textContent = item.summary;
      modalProblem.textContent = item.problem;
      modalRole.textContent = item.role;
      modalGroup.textContent = item.group;
      modalTech.textContent = item.tech;
      modalHighlights.textContent = item.highlights;

      modalLinks.innerHTML = "";
      if (item.url) {
        const externalBtn = document.createElement("a");
        externalBtn.href = item.url;
        externalBtn.target = "_blank";
        externalBtn.rel = "noopener noreferrer";
        externalBtn.className = "btn btn-primary";
        externalBtn.textContent = "Launch Live Project ↗";
        modalLinks.appendChild(externalBtn);
      }

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-ghost";
      closeBtn.textContent = "Close";
      closeBtn.addEventListener("click", () => {
        detailModal.hidden = true;
      });
      modalLinks.appendChild(closeBtn);

      detailModal.hidden = false;
    });
  });

  modalClose.addEventListener("click", () => {
    detailModal.hidden = true;
  });

  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      detailModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detailModal.hidden) {
      detailModal.hidden = true;
    }
  });

  // Toast, copy intro, CV text & print
  const toastBar = document.getElementById("toastBar");
  let toastTimeout = null;

  function notify(msg) {
    toastBar.textContent = msg;
    toastBar.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBar.hidden = true;
    }, 3200);
  }

  const introBioText =
    "Hi, I'm goytomwerkey — a 3rd-year Information Systems student at the University of Gondar (Tewodros Campus) building web apps, app-converted tools, games, and database-driven systems using VS Code, Java NetBeans, MySQL, and Oracle. Telegram: @gech9461 | WhatsApp: 0976941333 | Phone: 0994616055 | GitHub: https://github.com/gechcal";

  const cvSummaryText = [
    "Name: goytomwerkey",
    "Education: 3rd-Year Information Systems Student, University of Gondar (Tewodros Campus)",
    "Tools & Databases: Visual Studio Code, Java NetBeans, MySQL, Oracle",
    "Apps & Games: EthioCalendar, Calculator, Digital Clock, Neon Racing Game",
    "Systems & Market: Local Market Price Information System, LudoFriends, HabeshaModer Market",
    "Telegram: @gech9461 (https://t.me/gech9461)",
    "WhatsApp: 0976941333 (https://wa.me/251976941333)",
    "Phone: 0994616055",
    "GitHub: https://github.com/gechcal"
  ].join("\n");

  async function copyTextWithNotice(text, notice) {
    try {
      await navigator.clipboard.writeText(text);
      notify(notice);
    } catch {
      notify("Could not copy automatically in this browser.");
    }
  }

  document.getElementById("copyIntroBtn").addEventListener("click", () => {
    copyTextWithNotice(introBioText, "Developer summary & contacts copied.");
  });

  document.getElementById("copyBioFooterBtn").addEventListener("click", () => {
    copyTextWithNotice(introBioText, "Developer summary & contacts copied.");
  });

  document.getElementById("copyCvTextBtn").addEventListener("click", () => {
    copyTextWithNotice(cvSummaryText, "CV summary copied to clipboard.");
  });

  document.getElementById("printCvBtn").addEventListener("click", () => {
    window.print();
  });

  // Contact form handler
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const contactVal = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    if (!name || !contactVal || !message) return;

    const formatted = `From: ${name} (${contactVal})\n\n${message}`;
    const waUrl = `https://wa.me/251976941333?text=${encodeURIComponent(formatted)}`;
    const tgUrl = `https://t.me/gech9461`;

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Ignore clipboard permission restrictions
    }

    formFeedback.innerHTML =
      `Message copied to clipboard! Send directly via ` +
      `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp (0976941333) ↗</a>` +
      ` or ` +
      `<a href="${tgUrl}" target="_blank" rel="noopener noreferrer">Telegram (@gech9461) ↗</a>` +
      ` (paste message in Telegram).`;
    formFeedback.hidden = false;
    notify("Inquiry message copied. Choose WhatsApp or Telegram to send.");
  });

  contactForm.addEventListener("reset", () => {
    formFeedback.hidden = true;
    formFeedback.textContent = "";
  });
});