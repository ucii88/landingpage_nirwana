(() => {
  "use strict";

  const WA_NUMBER = "6289630141020";

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mobileMenu = document.getElementById("mobile-menu");

  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Dialog (<dialog>)
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById("project-dialog");
  const dialogImg = document.getElementById("dialog-project-img");
  const dialogTag = document.getElementById("dialog-project-tag");
  const dialogTitle = document.getElementById("dialog-project-title");
  const dialogDesc = document.getElementById("dialog-project-desc");
  const dialogWa = document.getElementById("dialog-project-wa");
  const dialogClose = document.getElementById("dialog-project-close");

  function openProjectDialog(project) {
    if (!dialog || !dialogImg || !dialogTitle) return;
    dialogImg.src = project.image;
    dialogImg.alt = `Proyek lanskap ${project.title}`;
    dialogTag.textContent = project.badge;
    dialogTitle.textContent = project.title;
    dialogDesc.textContent = project.description;
    if (dialogWa) {
      dialogWa.href = buildWhatsAppUrl(
        `Halo Nirwana Landscape, saya tertarik berkonsultasi mengenai proyek lanskap seperti ${project.title}.`
      );
    }
    dialog.showModal();
  }

  if (dialog) {
    if (dialogClose) {
      dialogClose.addEventListener("click", () => dialog.close());
    }
    // Fallback light-dismiss for browsers without native closedby="any"
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Portfolio Rendering & Filtering
     ------------------------------------------------------------------------ */
  const grid = document.querySelector("[data-projects-grid]");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const countEl = document.querySelector("[data-projects-count]");
  const projects = Array.isArray(window.NIRWANA_PROJECTS) ? window.NIRWANA_PROJECTS : [];

  function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-card__trigger";
    button.setAttribute("aria-label", `Lihat detail proyek ${project.title}`);

    const media = document.createElement("div");
    media.className = "project-card__media";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `Dokumentasi proyek lanskap ${project.title}`;
    img.width = 640;
    img.height = 400;
    img.loading = "lazy";
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "project-card__body";

    const tag = document.createElement("span");
    tag.className = "project-card__tag";
    tag.textContent = project.badge;

    const title = document.createElement("h3");
    title.className = "project-card__title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-card__desc";
    desc.textContent = project.description;

    body.append(tag, title, desc);
    button.append(media, body);
    button.addEventListener("click", () => openProjectDialog(project));

    article.appendChild(button);
    return article;
  }

  function renderProjects(filter) {
    if (!grid) return;
    const mode = grid.dataset.portfolioMode || "full";
    let filtered = [];

    if (mode === "home") {
      if (filter === "all") {
        filtered = projects.filter((item) => item.featured);
      } else {
        filtered = projects.filter((item) => item.homeCategory === filter).slice(0, 3);
      }
    } else {
      filtered =
        filter === "all"
          ? projects
          : projects.filter((item) => item.category === filter);
    }

    grid.innerHTML = "";
    const fragment = document.createDocumentFragment();
    filtered.forEach((project) => {
      fragment.appendChild(createProjectCard(project));
    });
    grid.appendChild(fragment);

    if (countEl) {
      countEl.textContent = `Menampilkan ${filtered.length} proyek`;
    }
  }

  if (grid && projects.length > 0) {
    renderProjects("all");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter || "all";
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects(selected);
      });
    });
  }
})();

