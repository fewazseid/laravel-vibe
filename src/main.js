import { bandFor, milestones, quiz, sections } from "./content.js";

const THEME_KEY = "lv-theme";
const CHECK_KEY = "lv-checks";

const app = document.querySelector("#app");

function loadChecks() {
  try {
    return JSON.parse(localStorage.getItem(CHECK_KEY)) || {};
  } catch {
    return {};
  }
}

const checks = loadChecks();

function doneCount() {
  return milestones.filter((item) => checks[item.id]).length;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#12110f" : "#f6f3ec";
  const button = document.querySelector("[data-theme-toggle]");
  if (button) {
    const dark = theme === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
}

function ringOffset() {
  const circumference = 94.2;
  const ratio = milestones.length ? doneCount() / milestones.length : 0;
  return circumference * (1 - ratio);
}

function groups() {
  const list = [];
  for (const section of sections) {
    let group = list.find((item) => item.name === section.group);
    if (!group) {
      group = { name: section.group, items: [] };
      list.push(group);
    }
    group.items.push(section);
  }
  return list;
}

function renderMilestones(host) {
  host.innerHTML = milestones
    .map(
      (item) => `
      <label class="check${checks[item.id] ? " done" : ""}">
        <input type="checkbox" data-check="${item.id}" ${checks[item.id] ? "checked" : ""} />
        <span class="stage-label">${item.stage}</span>
        <span>${item.label}</span>
      </label>`
    )
    .join("");
}

function renderQuiz(form) {
  form.innerHTML =
    quiz
      .map(
        (item, index) => `
        <fieldset>
          <legend>${item.q}</legend>
          ${item.options
            .map(
              (option, optionIndex) => `
              <label>
                <input type="radio" name="q${index}" value="${option.score}" ${optionIndex === 0 ? "required" : ""} />
                ${option.label}
              </label>`
            )
            .join("")}
        </fieldset>`
      )
      .join("") + `<button class="icon-btn" type="submit">Show my next phase</button>`;
}

function render() {
  const nav = groups()
    .map(
      (group) => `
      <div class="nav-group">${group.name}</div>
      ${group.items
        .map(
          (section) =>
            `<a href="#${section.id}" data-nav="${section.id}" data-tags="${section.tags.join(" ")}">${section.title}</a>`
        )
        .join("")}`
    )
    .join("");

  const blocks = sections
    .map(
      (section) => `
      <section class="block" id="${section.id}" data-tags="${section.tags.join(" ")}">
        ${section.id === "start" ? section.html : `<div class="panel">${section.html}</div>`}
      </section>`
    )
    .join("");

  app.innerHTML = `
    <a class="skip" href="#content">Skip to content</a>
    <div class="shell">
      <aside class="sidebar">
        <a class="brand" href="#start">
          <span class="mark">Lv</span>
          <span class="brand-copy"><strong>Laravel Vibe</strong><span>Zero to hero</span></span>
        </a>
        <nav class="nav">${nav}</nav>
      </aside>
      <div class="backdrop" data-backdrop></div>
      <div class="main">
        <header class="topbar">
          <button class="menu-btn" type="button" data-menu aria-expanded="false">Contents</button>
          <input class="search" data-search type="search" placeholder="Search the guide" aria-label="Search the guide" />
          <div class="progress-pill" title="Milestones complete">
            <svg class="ring" viewBox="0 0 36 36" aria-hidden="true">
              <circle class="track" cx="18" cy="18" r="15"></circle>
              <circle class="value" data-ring cx="18" cy="18" r="15" stroke-dasharray="94.2" stroke-dashoffset="${ringOffset()}"></circle>
            </svg>
            <span data-count>${doneCount()}/${milestones.length}</span>
            <span class="pct-label">done</span>
          </div>
          <button class="icon-btn" type="button" data-theme-toggle>Theme</button>
        </header>
        <div class="content" id="content">
          <div class="chips" role="toolbar" aria-label="Filter topics">
            ${["all", "path", "livewire", "inertia", "deploy", "senior", "playbook"]
              .map(
                (tag, index) =>
                  `<button class="chip" type="button" data-filter="${tag}" aria-pressed="${index === 0 ? "true" : "false"}">${labelFor(tag)}</button>`
              )
              .join("")}
          </div>
          ${blocks}
          <footer class="site">Independent study guide. Confirm commands against the docs for the Laravel version you installed.</footer>
        </div>
      </div>
    </div>
    <div class="toast" data-toast role="status">Copied</div>
  `;

  renderMilestones(document.querySelector("[data-milestones]"));
  renderQuiz(document.querySelector("[data-quiz]"));
  applyTheme(document.documentElement.dataset.theme || "light");
  bind();
}

function labelFor(tag) {
  const labels = {
    all: "All",
    path: "Path",
    livewire: "Livewire",
    inertia: "Inertia",
    deploy: "Deploy",
    senior: "Senior",
    playbook: "Playbook",
  };
  return labels[tag];
}

function updateProgress() {
  document.querySelector("[data-count]").textContent = `${doneCount()}/${milestones.length}`;
  document.querySelector("[data-ring]").setAttribute("stroke-dashoffset", String(ringOffset()));
}

function setNavOpen(open) {
  document.querySelector(".shell").classList.toggle("nav-open", open);
  document.querySelector("[data-menu]").setAttribute("aria-expanded", open ? "true" : "false");
}

function applyFilter(tag) {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === tag ? "true" : "false");
  });
  const show = (node) => tag === "all" || node.dataset.tags.split(" ").includes(tag);
  document.querySelectorAll("section.block").forEach((section) => {
    section.hidden = !show(section);
  });
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.hidden = !show(link);
  });
}

function bind() {
  document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  document.querySelector("[data-menu]").addEventListener("click", () => {
    const open = document.querySelector(".shell").classList.contains("nav-open");
    setNavOpen(!open);
  });
  document.querySelector("[data-backdrop]").addEventListener("click", () => setNavOpen(false));

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.querySelector("[data-search]").addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.filter === "all" ? "true" : "false");
    });
    document.querySelectorAll("section.block").forEach((section) => {
      const hit = !query || section.textContent.toLowerCase().includes(query);
      section.hidden = !hit;
    });
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const section = document.getElementById(link.dataset.nav);
      link.hidden = section?.hidden ?? false;
    });
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("[data-search]").value = "";
      applyFilter(button.dataset.filter);
    });
  });

  document.querySelector("[data-milestones]").addEventListener("change", (event) => {
    const input = event.target.closest("[data-check]");
    if (!input) return;
    checks[input.dataset.check] = input.checked;
    localStorage.setItem(CHECK_KEY, JSON.stringify(checks));
    input.closest(".check").classList.toggle("done", input.checked);
    updateProgress();
  });

  document.querySelector("[data-quiz]").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let score = 0;
    quiz.forEach((_, index) => {
      score += Number(data.get(`q${index}`) || 0);
    });
    const band = bandFor(score);
    const result = document.querySelector("[data-quiz-result]");
    result.hidden = false;
    result.innerHTML = `<strong>${band.title}</strong> · score ${score} / ${quiz.length * 3}<p>${band.text}</p><p><a href="${band.href}">Go to that section</a></p>`;
  });

  document.querySelector("#content").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const code = button.closest(".code")?.querySelector("code");
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch {
      const area = document.createElement("textarea");
      area.value = code.textContent;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    const toast = document.querySelector("[data-toast]");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1200);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      document.querySelectorAll("[data-nav]").forEach((link) => {
        if (link.dataset.nav === visible.target.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-15% 0px -70% 0px", threshold: [0.1, 0.25] }
  );
  document.querySelectorAll("section.block").forEach((section) => observer.observe(section));

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
      event.preventDefault();
      document.querySelector("[data-search]").focus();
    }
    if (event.key === "Escape") setNavOpen(false);
  });
}

render();
