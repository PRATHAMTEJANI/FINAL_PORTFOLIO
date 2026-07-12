const profile = {
  name: "Pratham Tejani",
  github: "https://github.com/PRATHAMTEJANI",
  linkedin: "https://www.linkedin.com/in/pratham-tejani-b76840328",
  publicRepos: 49,
  followers: 0,
  following: 0,
  createdAt: "2024-12-13",
  updatedAt: "2026-06-24"
};

// LinkedIn was protected by an auth wall during public extraction.
// TODO: Replace placeholder education, certifications, email, phone, and location in index.html with verified LinkedIn/resume details.

const skills = [
  { group: "Frontend", items: [["HTML5", 92], ["CSS3", 88], ["JavaScript", 84], ["React", 72]] },
  { group: "Backend", items: [["Node.js", 76], ["Express", 70], ["Python APIs", 74], ["REST", 78]] },
  { group: "Programming", items: [["Python", 88], ["C", 76], ["Java", 78], ["C++", 64]] },
  { group: "Databases", items: [["MongoDB", 70], ["JDBC", 58], ["Data Modeling", 62], ["CRUD", 76]] },
  { group: "Tools", items: [["Git", 82], ["GitHub", 88], ["Vercel", 62], ["VS Code", 86]] },
  { group: "Core Strengths", items: [["Problem Solving", 84], ["Debugging", 80], ["Learning Speed", 90], ["Documentation", 74]] }
];

const repositories = [
  { name: "personalconverter", url: "https://github.com/PRATHAMTEJANI/personalconverter", description: "Python utility project for conversion workflows and personal productivity practice.", language: "Python", homepage: "", updated: "2026-05-10", stars: 0, forks: 0 },
  { name: "STUDENT-ACTIVITY-REPORT", url: "https://github.com/PRATHAMTEJANI/STUDENT-ACTIVITY-REPORT", description: "Python project focused on student activity reporting and academic workflow tracking.", language: "Python", homepage: "", updated: "2026-05-07", stars: 0, forks: 0 },
  { name: "Python__X__Node_connectivity", url: "https://github.com/PRATHAMTEJANI/Python__X__Node_connectivity", description: "Full-stack app demonstrating Node.js and Python REST API communication through a user details form.", language: "HTML", homepage: "", updated: "2026-04-14", stars: 0, forks: 0 },
  { name: "JDBC_LEARNERS", url: "https://github.com/PRATHAMTEJANI/JDBC_LEARNERS", description: "Learning repository for Java database connectivity concepts.", language: "Other", homepage: "", updated: "2026-02-22", stars: 0, forks: 0 },
  { name: "Tracker-KURUKSHETRA-", url: "https://github.com/PRATHAMTEJANI/Tracker-KURUKSHETRA-", description: "Python tracking project connected to Kurukshetra workflows or event-style monitoring.", language: "Python", homepage: "", updated: "2026-02-03", stars: 0, forks: 0 },
  { name: "Notes-saver", url: "https://github.com/PRATHAMTEJANI/Notes-saver", description: "EJS notes application with a public Vercel deployment for saving and organizing notes.", language: "EJS", homepage: "https://notessaver-seven.vercel.app", updated: "2026-02-03", stars: 0, forks: 0 },
  { name: "Routing-POST-FEED-app", url: "https://github.com/PRATHAMTEJANI/Routing-POST-FEED-app", description: "EJS and Node routing project exploring post/feed application patterns.", language: "EJS", homepage: "", updated: "2025-12-27", stars: 0, forks: 0 },
  { name: "NEWS-WEBSITE", url: "https://github.com/PRATHAMTEJANI/NEWS-WEBSITE", description: "JavaScript news website project for API-driven or content-driven UI practice.", language: "JavaScript", homepage: "https://news-website-oxxh.vercel.app/", updated: "2025-11-05", stars: 0, forks: 0 },
  { name: "Bank-system-mini-1", url: "https://github.com/PRATHAMTEJANI/Bank-system-mini-1", description: "Simple beginner-friendly Java bank system project.", language: "Java", homepage: "", updated: "2025-02-26", stars: 0, forks: 0 },
  {
  name: "QUICKSHOW",
  url: "https://github.com/PRATHAMTEJANI/QUICKSHOW",
  description: "A modern movie discovery and ticket booking web application built with React. Users can browse movies, search titles, view detailed information, and enjoy a responsive, user-friendly interface.",
  language: "JavaScript",
  homepage: "https://reactcinemas.vercel.app/",
  updated: "2026-07-12",
  stars: 0,
  forks: 0
},
];

const typingPhrases = [
  "full-stack experiments.",
  "Python automation tools.",
  "clean web interfaces.",
  "c and algorithm projects.",
  
  
];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initTheme();
  initNavigation();
  initTyping();
  renderSkills();
  renderProjects();
  renderLanguageStats();
  //renderContributionGraph();
  initReveal();
  initCounters();
  initCursor();
  initTilt();
  initButtons();
  initContactForm();
  initBackToTop();
  initScrollProgress();
  $("#year").textContent = new Date().getFullYear();
});

function initPreloader() {
  window.addEventListener("load", () => {
    setTimeout(() => $(".preloader")?.classList.add("hidden"), 450);
  });
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const theme = saved || preferred;
  document.documentElement.dataset.theme = theme;
  $(".theme-icon").textContent = theme === "light" ? "☀" : "☾";

  $(".theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    $(".theme-icon").textContent = next === "light" ? "☀" : "☾";
  });
}

function initNavigation() {
  const toggle = $(".nav-toggle");
  const menu = $("#navMenu");
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = $$("main section[id]");
  window.addEventListener("scroll", () => {
    const current = sections.findLast((section) => section.offsetTop - 140 <= window.scrollY);
    $$(".nav-menu a").forEach((link) => {
      link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
    });
  }, { passive: true });
}

function initTyping() {
  const target = $(".typing-text");
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const phrase = typingPhrases[phraseIndex];
    target.textContent = phrase.slice(0, charIndex);

    if (!deleting && charIndex < phrase.length) {
      charIndex += 1;
      setTimeout(type, 70);
      return;
    }

    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      setTimeout(type, 1200);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(type, 38);
      return;
    }

    deleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    setTimeout(type, 220);
  };

  type();
}

function renderSkills() {
  const grid = $("#skillsGrid");
  grid.innerHTML = skills.map((group) => `
    <article class="skill-card reveal">
      <h3>${group.group}</h3>
      <div class="skill-items">
        ${group.items.map(([name, level]) => `
          <div class="skill-line">
            <div class="skill-top"><span>${name}</span><span>${level}%</span></div>
            <div class="skill-bar"><span class="skill-fill" data-width="${level}%"></span></div>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function renderProjects() {
  const grid = $("#projectsGrid");
  const filters = $("#projectFilters");
  const languages = ["All", ...new Set(repositories.map((repo) => repo.language || "Other"))].sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));
  let active = "All";
  let query = "";

  filters.innerHTML = languages.map((language) => `<button class="filter-btn ${language === "All" ? "active" : ""}" type="button" data-filter="${language}">${language}</button>`).join("");

  const paint = () => {
    const normalizedQuery = query.trim().toLowerCase();
    const visible = repositories.filter((repo) => {
      const matchesFilter = active === "All" || repo.language === active;
      const haystack = `${repo.name} ${repo.language} ${repo.description}`.toLowerCase();
      return matchesFilter && haystack.includes(normalizedQuery);
    });

    grid.innerHTML = visible.map((repo) => projectCard(repo)).join("") || `
      <article class="glass-panel">
        <h3>No matching projects</h3>
        <p>Try another search term or filter.</p>
      </article>
    `;
    initTilt();
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    active = button.dataset.filter;
    $$(".filter-btn", filters).forEach((btn) => btn.classList.toggle("active", btn === button));
    paint();
  });

  $("#projectSearch").addEventListener("input", (event) => {
    query = event.target.value;
    paint();
  });

  paint();
}

function projectCard(repo) {
  const technologies = inferTechnologies(repo);
  const demoHref = repo.homepage || repo.url;
  const demoLabel = repo.homepage ? "Live Demo" : "Repo Preview";
  return `
    <article class="project-card tilt-card reveal visible" data-language="${repo.language}">
      <img src="assets/images/project-placeholder.svg" alt="${repo.name} project preview" loading="lazy">
      <div class="project-content">
        <div class="project-meta">
          <span class="pill">${repo.language || "Other"}</span>
          <span class="pill">${formatDate(repo.updated)}</span>
          <span class="pill">${repo.stars} stars</span>
        </div>
        <h3>${repo.name}</h3>
        <p>${repo.description}</p>
        <div class="tech-list">${technologies.map((tech) => `<span>${tech}</span>`).join("")}</div>
        <div class="project-actions">
          <a class="btn btn-secondary" href="${repo.url}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn btn-primary" href="${demoHref}" target="_blank" rel="noopener">${demoLabel}</a>
        </div>
      </div>
    </article>
  `;
}

function inferTechnologies(repo) {
  const base = new Set([repo.language || "GitHub"]);
  const name = repo.name.toLowerCase();
  const description = repo.description.toLowerCase();
  if (name.includes("node") || description.includes("node")) base.add("Node.js");
  if (name.includes("react") || description.includes("react")) base.add("React");
  if (name.includes("mongo")) base.add("MongoDB");
  if (description.includes("api") || name.includes("connectivity")) base.add("REST API");
  if (repo.homepage) base.add("Vercel");
  if (repo.language === "HTML" || repo.language === "JavaScript" || repo.language === "EJS") {
    base.add("HTML");
    base.add("CSS");
  }
  return [...base].slice(0, 5);
}

function renderLanguageStats() {
  const counts = repositories.reduce((acc, repo) => {
    const language = repo.language || "Other";
    acc[language] = (acc[language] || 0) + 1;
    return acc;
  }, {});
  const total = repositories.length;
  $("#languageList").innerHTML = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => {
      const percent = Math.round((count / total) * 100);
      return `
        <div class="language-item">
          <div class="language-label"><span>${language}</span><span>${count} repos</span></div>
          <div class="skill-bar"><span class="skill-fill" style="width:${percent}%"></span></div>
        </div>
      `;
    }).join("");
}

// function renderContributionGraph() {
//   const grid = $(".contribution-grid");
//   grid.innerHTML = Array.from({ length: 126 }, (_, index) => `<span style="opacity:${0.35 + ((index * 7) % 60) / 100}"></span>`).join("");
// }

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      $$(".skill-fill", entry.target).forEach((bar) => {
        bar.style.width = bar.dataset.width || bar.style.width;
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  $$(".reveal").forEach((element) => observer.observe(element));
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  $$("[data-counter]").forEach((counter) => observer.observe(counter));
}

function animateCounter(element) {
  const target = Number(element.dataset.counter);
  const duration = target > 1000 ? 1000 : 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function initCursor() {
  const dot = $(".cursor-dot");
  const outline = $(".cursor-outline");
  let x = 0;
  let y = 0;
  let outlineX = 0;
  let outlineY = 0;

  window.addEventListener("mousemove", (event) => {
    x = event.clientX;
    y = event.clientY;
    document.body.style.setProperty("--mouse-x", `${x}px`);
    document.body.style.setProperty("--mouse-y", `${y}px`);
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }, { passive: true });

  const animate = () => {
    outlineX += (x - outlineX) * 0.18;
    outlineY += (y - outlineY) * 0.18;
    outline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };
  animate();

  $$("a, button, input, textarea, .tilt-card").forEach((element) => {
    element.addEventListener("mouseenter", () => outline.classList.add("active"));
    element.addEventListener("mouseleave", () => outline.classList.remove("active"));
  });
}

function initTilt() {
  $$(".tilt-card").forEach((card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "true";
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initButtons() {
  $$(".btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

function initContactForm() {
  const form = $("#contactForm");
  const message = $(".form-message");
  const submitButton = form.querySelector('button[type="submit"]');
  const fallback = $("#mailFallback");
  const targetEmail = "arjuntejani369@gmail.com";

  form.addEventListener("input", () => {
    const data = new FormData(form);
    fallback.href = buildMailto(
      targetEmail,
      String(data.get("name") || ""),
      String(data.get("email") || ""),
      String(data.get("message") || "")
    );
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const text = String(data.get("message") || "").trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      showFormMessage("Please enter your name.", "error");
      return;
    }
    if (!emailValid) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }
    if (text.length < 10) {
      showFormMessage("Please write a message with at least 10 characters.", "error");
      return;
    }

    data.set("_replyto", email);
    data.set("email", email);
    fallback.href = buildMailto(targetEmail, name, email, text);
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    showFormMessage("Sending message securely...", "success");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Mail service needs activation or blocked the request.");
      }

      form.reset();
      fallback.href = buildMailto(targetEmail, "", "", "");
      showFormMessage("Message sent. Please check arjuntejani369@gmail.com inbox or spam.", "success");
    } catch (error) {
      showFormMessage("Auto mail needs one-time FormSubmit activation. Click direct mail below, or check inbox/spam for activation.", "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    }
  });

  function showFormMessage(text, type) {
    message.textContent = text;
    message.className = `form-message ${type}`;
  }

  function buildMailto(to, name, email, text) {
    const subject = encodeURIComponent("Portfolio Contact Message");
    const body = encodeURIComponent(
      `Name: ${name || ""}\nEmail: ${email || ""}\n\nMessage:\n${text || ""}`
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }
}

function initBackToTop() {
  const button = $(".back-to-top");
  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });

  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initScrollProgress() {
  const bar = $(".scroll-progress");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${percent}%`;
  }, { passive: true });
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(date));
}
