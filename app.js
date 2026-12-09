/* ==========================================================================
   Junaid (0Junaid0) — Interactive Portfolio Controller
   ========================================================================== */

(() => {
  const { profile, experience, education, achievements, projects, skills, timeline } = PORTFOLIO_DATA;

  // State
  let activeCategory = "all";
  let searchQuery = "";
  let activeSkillProjectIds = null;
  let activeSkillLabel = "";
  let activeSkillDomain = Object.keys(skills)[0];
  let termHistory = [];
  let termHistoryIdx = -1;
  let cmdSelectedIdx = 0;

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function copyText(text, label = "Copied to clipboard") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(label);
  }

  // --------------------------------------------------------------------------
  // 1. Theme Toggle
  // --------------------------------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem("junaid-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    $("#themeToggle").addEventListener("click", toggleTheme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("junaid-theme", next);
    showToast(`Switched to ${next} mode`);
    return next;
  }

  // --------------------------------------------------------------------------
  // 2. Hero Bio, Stats & Typewriter
  // --------------------------------------------------------------------------
  function initHero() {
    $("#heroBio").textContent = profile.bio;

    const statsEl = $("#heroStats");
    statsEl.innerHTML = profile.stats
      .map(
        (s) => `
        <div class="stat-item">
          <span class="stat-value" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span>
          <span class="stat-label">${s.label}</span>
        </div>`
      )
      .join("");

    // Animate stat numbers
    $$(".stat-value").forEach((el) => {
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 24));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        el.textContent = `${current}${suffix}`;
        if (current >= target) clearInterval(timer);
      }, 32);
    });

    // Typewriter
    const tw = $("#typewriter");
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const word = profile.roles[roleIdx];
      if (!deleting) {
        charIdx++;
        tw.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 62);
      } else {
        charIdx--;
        tw.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % profile.roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 34);
      }
    }
    tick();

    $("#openLatestProject").addEventListener("click", () => openProjectModal("taskflow"));
  }

  // --------------------------------------------------------------------------
  // 3. Interactive P2P Constellation Canvas
  // --------------------------------------------------------------------------
  function initCanvas() {
    const canvas = $("#networkCanvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(62, Math.max(28, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    const hero = $("#hero");
    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(5, 150, 105, 0.5)" : "rgba(16, 185, 129, 0.55)";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Gentle mouse attraction
        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 150 && mdist > 1) {
          n.x += (mdx / mdist) * 0.35;
          n.y += (mdy / mdist) * 0.35;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (isLight ? 0.22 : 0.28);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // --------------------------------------------------------------------------
  // 4. Spotlight Hover Effect
  // --------------------------------------------------------------------------
  function attachSpotlightListeners() {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  }

  // --------------------------------------------------------------------------
  // 4b. Industry Experience Section
  // --------------------------------------------------------------------------
  function initExperience() {
    const list = $("#experienceList");
    if (!list || !experience) return;

    list.innerHTML = experience
      .map(
        (exp) => `
        <article class="experience-card spotlight-card reveal">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${exp.role}</h3>
              <div class="exp-company-row">
                <a href="${exp.companyUrl}" target="_blank" rel="noopener noreferrer" class="exp-company-link">${exp.company} ↗</a>
                <span class="mono-dim">· ${exp.location}</span>
              </div>
            </div>
            <span class="exp-period">${exp.period}</span>
          </div>

          <p class="exp-summary">${exp.summary}</p>

          <ul class="highlights-list">
            ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>

          <div class="exp-actions">
            <a href="${exp.links[1].url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${exp.links[1].label} ↗</a>
            <a href="${exp.links[2].url}" target="_blank" rel="noopener noreferrer" class="btn btn-apk">${exp.links[2].label} ↓</a>
            <a href="${exp.links[0].url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${exp.links[0].label} ↗</a>
            <button type="button" class="btn btn-ghost exp-inspect-btn" data-project-id="${exp.projectId}">Inspect MyoneZ Architecture →</button>
          </div>
        </article>`
      )
      .join("");

    $$(".exp-inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  // --------------------------------------------------------------------------
  // 5. Projects Grid, Filtering & Modal
  // --------------------------------------------------------------------------
  function renderProjects() {
    const grid = $("#projectsGrid");
    const empty = $("#emptyState");
    const banner = $("#activeSkillBanner");
    const q = searchQuery.trim().toLowerCase();

    if (activeSkillProjectIds) {
      banner.hidden = false;
      $("#activeSkillName").textContent = activeSkillLabel;
    } else {
      banner.hidden = true;
    }

    const filtered = projects.filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (activeSkillProjectIds && !activeSkillProjectIds.includes(p.id)) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.summary} ${p.language} ${p.stack.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card spotlight-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.name} architecture">
          <div class="project-top">
            <span class="lang-pill">
              <span class="lang-dot" style="background: ${p.languageColor}"></span>
              ${p.language}
            </span>
            ${p.featured ? '<span class="featured-tag">Featured</span>' : `<span class="project-date">${p.year}</span>`}
          </div>

          <h3 class="project-title">${p.name}</h3>
          <p class="project-sub">${p.subtitle}</p>
          ${p.demoUrl || p.apkUrl ? `
            <div class="project-live-badges">
              ${p.demoUrl ? `<span class="live-chip">Live Deployment</span>` : ""}
              ${p.apkUrl ? `<span class="live-chip apk">Android APK</span>` : ""}
            </div>` : ""}
          <p class="project-desc">${p.summary}</p>

          <div class="project-tags">
            ${p.stack.slice(0, 5).map((t) => `<span class="tag">${t}</span>`).join("")}
            ${p.stack.length > 5 ? `<span class="tag">+${p.stack.length - 5}</span>` : ""}
          </div>

          <div class="project-footer">
            <span class="inspect-cue">Inspect Architecture <span>→</span></span>
            <span class="project-date">${p.updated}</span>
          </div>
        </article>`
      )
      .join("");

    $$(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function initProjectControls() {
    $$("#filterPills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#filterPills .pill").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        activeCategory = btn.dataset.filter;
        renderProjects();
      });
    });

    const searchInput = $("#projectSearch");
    const clearBtn = $("#clearSearch");

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      clearBtn.hidden = !searchQuery;
      renderProjects();
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      clearBtn.hidden = true;
      renderProjects();
      searchInput.focus();
    });

    $("#clearSkillFilter").addEventListener("click", () => {
      activeSkillProjectIds = null;
      activeSkillLabel = "";
      renderProjects();
    });

    $("#resetFiltersBtn").addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      activeSkillProjectIds = null;
      activeSkillLabel = "";
      searchInput.value = "";
      clearBtn.hidden = true;
      $$("#filterPills .pill").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      renderProjects();
    });

    renderProjects();
  }

  function openProjectModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p) return;

    $("#modalBadges").innerHTML = `
      <span class="lang-pill"><span class="lang-dot" style="background:${p.languageColor}"></span>${p.language}</span>
      <span class="featured-tag">${p.updated}</span>
    `;
    $("#modalTitle").textContent = p.name;
    $("#modalSubtitle").textContent = p.subtitle;
    $("#modalSummary").textContent = p.summary;

    $("#modalArch").innerHTML = p.architecture
      .map(
        (stage, i) => `
        <div class="arch-step">
          <div class="arch-step-num">STAGE 0${i + 1}</div>
          <div class="arch-step-title">${stage.step}</div>
          <div class="arch-step-detail">${stage.detail}</div>
        </div>`
      )
      .join("");

    $("#modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    $("#modalStack").innerHTML = p.stack.map((s) => `<span class="tag">${s}</span>`).join("");

    const cloneCmd = `git clone ${p.repoUrl}.git`;
    $("#modalCloneCmd").textContent = cloneCmd;
    $("#copyCloneBtn").onclick = () => copyText(cloneCmd, "Clone command copied!");

    $("#modalRepoLink").href = p.repoUrl;
    const demoLink = $("#modalDemoLink");
    if (p.demoUrl) {
      demoLink.href = p.demoUrl;
      demoLink.textContent = `${p.demoLabel || "Live / Video Demo"} ↗`;
      demoLink.hidden = false;
    } else {
      demoLink.hidden = true;
    }

    const apkLink = $("#modalApkLink");
    if (p.apkUrl) {
      apkLink.href = p.apkUrl;
      apkLink.hidden = false;
    } else {
      apkLink.hidden = true;
    }

    $("#projectModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    $("#projectModal").hidden = true;
    document.body.style.overflow = "";
  }

  function initModals() {
    $("#modalClose").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });
  }

  // --------------------------------------------------------------------------
  // 6. Interactive Terminal
  // --------------------------------------------------------------------------
  function initTerminal() {
    const out = $("#terminalOutput");
    const input = $("#terminalInput");
    const form = $("#terminalForm");

    function print(html) {
      const div = document.createElement("div");
      div.className = "term-line";
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function printWelcome() {
      print(`<span class="term-accent">Welcome to Junaid's Interactive Portfolio Shell (v2.0)</span>`);
      print(`<span class="term-muted">Connected to github.com/0Junaid0 · Type <span class="term-cmd">help</span> to see available commands.</span>`);
    }

    function runCommand(raw) {
      const cmdStr = raw.trim();
      if (!cmdStr) return;

      termHistory.unshift(cmdStr);
      termHistoryIdx = -1;

      print(`<span class="prompt-user">junaid@0Junaid0</span>:<span class="prompt-path">~</span>$ <span class="term-cmd">${escapeHtml(cmdStr)}</span>`);

      const [cmd, ...args] = cmdStr.toLowerCase().split(/\s+/);
      const arg = args.join(" ");

      switch (cmd) {
        case "help":
          print(
            [
              `<span class="term-accent">Available commands:</span>`,
              `  <span class="term-cmd">whoami</span>              — Bio, education & engineering focus`,
              `  <span class="term-cmd">experience</span>          — Internship @ Eutropia IT & MyoneZ launch`,
              `  <span class="term-cmd">ls</span>                  — List all portfolio projects`,
              `  <span class="term-cmd">cat &lt;project&gt;</span>       — Show architecture, stack & live links`,
              `  <span class="term-cmd">open &lt;project&gt;</span>      — Open visual case-study modal`,
              `  <span class="term-cmd">skills</span>              — List core domains & technologies`,
              `  <span class="term-cmd">theme</span>               — Toggle dark / light mode`,
              `  <span class="term-cmd">github</span>              — Open github.com/0Junaid0`,
              `  <span class="term-cmd">clear</span>               — Clear terminal output`
            ].join("\n")
          );
          break;

        case "whoami":
          print(
            [
              `<span class="term-accent">${profile.fullName} (@${profile.handle})</span> — ${profile.tagline}`,
              `Experience  : Software Engineering Intern @ Eutropia IT (Aug – Dec 2026)`,
              `Education   : ${education.degree}, ${education.institution} (VC List x2, Dean's List)`,
              `Contact     : ${profile.email} | ${profile.phone}`,
              `GitHub      : ${profile.githubUrl}`
            ].join("\n")
          );
          break;

        case "education":
        case "edu":
          print(
            [
              `<span class="term-accent">${education.degree}</span> — ${education.institution}`,
              ...education.honors.map((h) => `  • ${h.title}: ${h.detail}`),
              `Coursework  : ${education.coursework.join(", ")}`
            ].join("\n")
          );
          break;

        case "cv": {
          const a = document.createElement("a");
          a.href = profile.cvFile;
          a.download = profile.cvFile;
          a.click();
          print(`<span class="term-accent">Downloading ${profile.cvFile}...</span>`);
          break;
        }

        case "experience":
        case "exp": {
          const e = experience[0];
          print(
            [
              `<span class="term-accent">${e.role} @ ${e.company}</span> (${e.period})`,
              `Website     : ${e.companyUrl}`,
              `Deliverable : ${e.summary}`,
              `Live Web    : https://myone-z.vercel.app/`,
              `Android APK : https://drive.google.com/file/d/1viYbSI0pObRfRJevBQwPaeUr94nq0zBm/view?usp=sharing`
            ].join("\n")
          );
          break;
        }

        case "ls":
          print(
            projects
              .map((p) => `  <span class="term-accent">${p.id.padEnd(18)}</span> <span class="term-muted">[${p.language.padEnd(10)}]</span> ${p.subtitle}`)
              .join("\n")
          );
          break;

        case "cat": {
          if (!arg) {
            print(`<span class="term-warn">Usage: cat &lt;project-id&gt; (try: cat taskflow, cat gridwise, cat myonez)</span>`);
            break;
          }
          const proj = projects.find((p) => p.id.includes(arg) || p.name.toLowerCase().includes(arg));
          if (!proj) {
            print(`<span class="term-warn">Project '${escapeHtml(arg)}' not found. Run 'ls' to view IDs.</span>`);
            break;
          }
          const extraLinks = [
            proj.demoUrl ? `<span class="term-cmd">Live:</span> ${proj.demoUrl}` : null,
            proj.apkUrl ? `<span class="term-cmd">APK:</span>  ${proj.apkUrl}` : null
          ].filter(Boolean);
          print(
            [
              `<span class="term-accent"># ${proj.name}</span> — ${proj.subtitle}`,
              `${proj.summary}`,
              `<span class="term-cmd">Stack:</span> ${proj.stack.join(", ")}`,
              `<span class="term-cmd">Pipeline:</span> ${proj.architecture.map((a) => a.step).join(" -> ")}`,
              `<span class="term-cmd">Repo:</span> ${proj.repoUrl}`,
              ...extraLinks
            ].join("\n")
          );
          break;
        }

        case "open": {
          const proj = projects.find((p) => p.id.includes(arg) || p.name.toLowerCase().includes(arg));
          if (!proj) {
            print(`<span class="term-warn">Project '${escapeHtml(arg)}' not found. Run 'ls' first.</span>`);
          } else {
            openProjectModal(proj.id);
            print(`<span class="term-accent">Opened architecture modal for ${proj.name}.</span>`);
          }
          break;
        }

        case "skills":
          print(
            Object.entries(skills)
              .map(([domain, list]) => `<span class="term-accent">${domain}:</span> ${list.map((s) => s.name).join(" · ")}`)
              .join("\n")
          );
          break;

        case "theme": {
          const next = toggleTheme();
          print(`<span class="term-accent">Theme switched to ${next} mode.</span>`);
          break;
        }

        case "github":
          window.open(profile.githubUrl, "_blank", "noopener");
          print(`<span class="term-accent">Opening ${profile.githubUrl} in a new tab...</span>`);
          break;

        case "clear":
          out.innerHTML = "";
          break;

        default:
          print(`<span class="term-warn">Command not found: '${escapeHtml(cmd)}'. Type 'help' for a list of commands.</span>`);
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (termHistoryIdx + 1 < termHistory.length) {
          termHistoryIdx++;
          input.value = termHistory[termHistoryIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (termHistoryIdx > 0) {
          termHistoryIdx--;
          input.value = termHistory[termHistoryIdx];
        } else {
          termHistoryIdx = -1;
          input.value = "";
        }
      }
    });

    $$(".terminal-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        runCommand(chip.dataset.cmd);
        input.focus();
      });
    });

    $("#terminalClearBtn").addEventListener("click", () => {
      out.innerHTML = "";
      printWelcome();
    });

    printWelcome();
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // --------------------------------------------------------------------------
  // 7. Interactive Skills & Systems Matrix
  // --------------------------------------------------------------------------
  function initSkills() {
    const tabsEl = $("#skillTabs");
    const domains = Object.keys(skills);

    function renderTabs() {
      tabsEl.innerHTML = domains
        .map(
          (domain) => `
          <button class="skill-tab ${domain === activeSkillDomain ? "active" : ""}" data-domain="${domain}" role="tab" aria-selected="${domain === activeSkillDomain}">
            <span>${domain}</span>
            <span>${skills[domain].length}</span>
          </button>`
        )
        .join("");

      $$(".skill-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSkillDomain = btn.dataset.domain;
          renderTabs();
          renderPanel();
        });
      });
    }

    function renderPanel() {
      const panel = $("#skillPanel");
      const list = skills[activeSkillDomain];
      panel.innerHTML = `
        <div class="skill-list">
          ${list
            .map(
              (s) => `
              <div class="skill-row" data-skill-name="${s.name}" data-project-ids="${s.projects.join(",")}" title="Click to filter projects using ${s.name}">
                <div class="skill-row-top">
                  <span class="skill-name">${s.name}</span>
                  <span class="skill-meta">${s.projects.length} project${s.projects.length > 1 ? "s" : ""} · ${s.level}%</span>
                </div>
                <div class="skill-bar-bg">
                  <div class="skill-bar-fill" style="width: ${s.level}%"></div>
                </div>
              </div>`
            )
            .join("")}
        </div>`;

      $$(".skill-row").forEach((row) => {
        row.addEventListener("click", () => {
          activeSkillProjectIds = row.dataset.projectIds.split(",");
          activeSkillLabel = row.dataset.skillName;
          activeCategory = "all";
          $$("#filterPills .pill").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
          renderProjects();
          $("#projects").scrollIntoView({ behavior: "smooth" });
          showToast(`Filtered projects using ${activeSkillLabel}`);
        });
      });
    }

    renderTabs();
    renderPanel();
  }

  // --------------------------------------------------------------------------
  // 8. Education, Achievements & Engineering Journey Timeline
  // --------------------------------------------------------------------------
  function initTimeline() {
    const credGrid = $("#credentialsGrid");
    if (credGrid && education && achievements) {
      credGrid.innerHTML = `
        <article class="credential-card spotlight-card">
          <div class="credential-eyebrow">Education &amp; Academic Honors</div>
          <h3 class="credential-title">${education.degree}</h3>
          <p class="credential-sub">${education.institution} · ${education.location}</p>
          <ul class="credential-list">
            ${education.honors
              .map(
                (h) => `
                <li>
                  <div class="credential-item-title">${h.title}</div>
                  <div class="credential-item-meta">${h.detail}${h.pdfUrl ? ` · <a href="${h.pdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Certificate [PDF] ↗</a>` : ""}</div>
                </li>`
              )
              .join("")}
          </ul>
          <div class="coursework-tags">
            ${education.coursework.map((c) => `<span class="tag">${c}</span>`).join("")}
          </div>
        </article>

        <article class="credential-card spotlight-card">
          <div class="credential-eyebrow">Achievements &amp; Certifications</div>
          <h3 class="credential-title">Competitions &amp; Showcases</h3>
          <p class="credential-sub">Inter-university hackathons &amp; software project showcases</p>
          <ul class="credential-list">
            ${achievements
              .map(
                (a) => `
                <li>
                  <div class="credential-item-title">${a.title}</div>
                  <div class="credential-item-meta">${a.org} · ${a.date}${a.pdfUrl ? ` · <a href="${a.pdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Certificate [PDF] ↗</a>` : ""}</div>
                  <div class="credential-item-meta">${a.detail}</div>
                </li>`
              )
              .join("")}
          </ul>
        </article>`;
    }

    $("#timeline").innerHTML = timeline
      .map(
        (item) => `
        <div class="timeline-item spotlight-card reveal">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-period">${item.period}</div>
          <h3 class="timeline-title">${item.title}</h3>
          <div class="timeline-org">${item.org}</div>
          <p class="timeline-desc">${item.description}</p>
        </div>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 9. Command Palette (Ctrl+K)
  // --------------------------------------------------------------------------
  function initCommandPalette() {
    const backdrop = $("#cmdPalette");
    const input = $("#cmdInput");
    const resultsEl = $("#cmdResults");

    const baseActions = [
      ...projects.map((p) => ({
        title: p.name,
        sub: p.subtitle,
        type: "Project",
        run: () => openProjectModal(p.id)
      })),
      { title: "Download Updated CV (.docx)", sub: "Mohammed_Junaid_Al_Rashid_CV_Updated.docx", type: "CV", run: () => { const a = document.createElement("a"); a.href = profile.cvFile; a.download = profile.cvFile; a.click(); showToast("Downloading CV..."); } },
      { title: "Copy Email Address", sub: profile.email, type: "Contact", run: () => copyText(profile.email, "Email copied!") },
      { title: "Jump to Experience", sub: "Software Engineering Intern @ Eutropia IT", type: "Section", run: () => $("#experience").scrollIntoView({ behavior: "smooth" }) },
      { title: "Open MyoneZ Live Web App", sub: "https://myone-z.vercel.app/", type: "Live", run: () => window.open("https://myone-z.vercel.app/", "_blank", "noopener") },
      { title: "Download MyoneZ Android APK", sub: "Expo EAS Android build", type: "APK", run: () => window.open("https://drive.google.com/file/d/1viYbSI0pObRfRJevBQwPaeUr94nq0zBm/view?usp=sharing", "_blank", "noopener") },
      { title: "Visit Eutropia IT", sub: "https://eutropia-it.com/", type: "External", run: () => window.open("https://eutropia-it.com/", "_blank", "noopener") },
      { title: "Jump to Projects", sub: "Interactive project showcase", type: "Section", run: () => $("#projects").scrollIntoView({ behavior: "smooth" }) },
      { title: "Jump to Terminal", sub: "Live portfolio CLI shell", type: "Section", run: () => { $("#terminal").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#terminalInput").focus(), 350); } },
      { title: "Jump to Skills Matrix", sub: "Technologies & cross-filters", type: "Section", run: () => $("#skills").scrollIntoView({ behavior: "smooth" }) },
      { title: "Toggle Dark / Light Theme", sub: "Switch interface color palette", type: "Action", run: () => toggleTheme() },
      { title: "Open GitHub Profile", sub: "github.com/0Junaid0", type: "External", run: () => window.open(profile.githubUrl, "_blank", "noopener") }
    ];

    let currentMatches = baseActions;

    function open() {
      backdrop.hidden = false;
      input.value = "";
      cmdSelectedIdx = 0;
      render("");
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      backdrop.hidden = true;
    }

    function render(query) {
      const q = query.trim().toLowerCase();
      currentMatches = baseActions.filter((a) => `${a.title} ${a.sub} ${a.type}`.toLowerCase().includes(q));
      cmdSelectedIdx = 0;

      if (!currentMatches.length) {
        resultsEl.innerHTML = `<div class="cmd-item"><span class="cmd-item-sub">No matching commands found.</span></div>`;
        return;
      }

      resultsEl.innerHTML = currentMatches
        .map(
          (item, i) => `
          <button class="cmd-item ${i === cmdSelectedIdx ? "selected" : ""}" data-idx="${i}" type="button">
            <div>
              <div class="cmd-item-title">${item.title}</div>
              <div class="cmd-item-sub">${item.sub}</div>
            </div>
            <span class="cmd-item-type">${item.type}</span>
          </button>`
        )
        .join("");

      $$(".cmd-item[data-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = currentMatches[Number(btn.dataset.idx)];
          close();
          item.run();
        });
      });
    }

    $("#cmdTrigger").addEventListener("click", open);
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === "cmdPalette") close();
    });

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(1, currentMatches.length);
        updateSelection();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + currentMatches.length) % Math.max(1, currentMatches.length);
        updateSelection();
      } else if (e.key === "Enter" && currentMatches[cmdSelectedIdx]) {
        e.preventDefault();
        const item = currentMatches[cmdSelectedIdx];
        close();
        item.run();
      }
    });

    function updateSelection() {
      $$(".cmd-item[data-idx]").forEach((el, idx) => el.classList.toggle("selected", idx === cmdSelectedIdx));
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.hidden) open();
        else close();
      } else if (e.key === "Escape") {
        if (!backdrop.hidden) close();
        if (!$("#projectModal").hidden) closeProjectModal();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. Contact, Mobile Menu, Scroll Progress & Reveals
  // --------------------------------------------------------------------------
  function initContactAndNav() {
    $("#copyPhoneBtn").addEventListener("click", () => {
      copyText(profile.phone, "Phone number copied!");
      $("#copyPhoneStatus").textContent = "Copied: " + profile.phone;
      setTimeout(() => ($("#copyPhoneStatus").textContent = profile.phone), 2400);
    });

    $("#copyGithubBtn").addEventListener("click", () => {
      copyText(profile.githubUrl, "GitHub URL copied!");
      $("#copyGithubStatus").textContent = "Copied: github.com/0Junaid0";
      setTimeout(() => ($("#copyGithubStatus").textContent = "Click to copy link"), 2400);
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const email = $("#senderEmail").value.trim();
      const msg = $("#senderMessage").value.trim();
      const formatted = `Hi Junaid,\n\n${msg}\n\n— ${name} (${email})`;
      copyText(formatted, "Message copied — ready to send!");
      $("#formFeedback").textContent = `Thanks ${name}! Your formatted note has been copied to your clipboard so you can paste it directly into an email or GitHub message.`;
      e.target.reset();
    });

    // Mobile nav toggle
    const navLinks = $("#navLinks");
    $("#mobileMenuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
    $$(".nav-link").forEach((link) => link.addEventListener("click", () => navLinks.classList.remove("open")));

    // Scroll progress + active section
    const sections = ["experience", "projects", "terminal", "skills", "journey", "contact"].map((id) => document.getElementById(id));
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      $("#scrollProgress").style.width = `${Math.min(100, Math.max(0, pct))}%`;

      const y = window.scrollY + 140;
      sections.forEach((sec) => {
        if (!sec) return;
        const link = $(`.nav-link[href="#${sec.id}"]`);
        if (!link) return;
        const active = y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight;
        link.classList.toggle("active", active);
      });
    });

    // Scroll reveal observer (also reveals elements above or inside viewport on fast jumps)
    const revealEls = $$(".reveal");
    const revealVisibleNow = () => {
      const vh = window.innerHeight || 800;
      revealEls.forEach((el) => {
        if (el.classList.contains("visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) {
          el.classList.add("visible");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    revealEls.forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    revealVisibleNow();
  }

  // Boot
  initTheme();
  initHero();
  initCanvas();
  attachSpotlightListeners();
  initExperience();
  initProjectControls();
  initModals();
  initTerminal();
  initSkills();
  initTimeline();
  initCommandPalette();
  initContactAndNav();
})();
