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
     Helpers for Multi-Photo & Sub-Projects
     ------------------------------------------------------------------------ */
  function getSubProjects(item) {
    if (Array.isArray(item.projects) && item.projects.length > 0) {
      return item.projects;
    }
    return [
      {
        name: item.title,
        location: item.location || "Bandung",
        description: item.description,
        images: item.image ? [item.image] : []
      }
    ];
  }

  function getUniquePhotos(item) {
    const set = new Set();
    if (item.image) set.add(item.image);
    getSubProjects(item).forEach((sub) => {
      if (Array.isArray(sub.images)) {
        sub.images.forEach((src) => {
          if (src) set.add(src);
        });
      }
    });
    return Array.from(set);
  }

  /* ------------------------------------------------------------------------
     Project Detail Dialog (<dialog>) with Multi-Photo Gallery & Project Tabs
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById("project-dialog");
  const dialogImg = document.getElementById("dialog-project-img");
  const dialogPlaceholder = document.getElementById("dialog-project-placeholder");
  const dialogPrev = document.getElementById("dialog-gallery-prev");
  const dialogNext = document.getElementById("dialog-gallery-next");
  const dialogCounter = document.getElementById("dialog-gallery-counter");
  const dialogThumbs = document.getElementById("dialog-gallery-thumbs");
  const dialogTag = document.getElementById("dialog-project-tag");
  const dialogLocation = document.getElementById("dialog-project-location");
  const dialogTitle = document.getElementById("dialog-project-title");
  const dialogSubWrapper = document.getElementById("dialog-subprojects-wrap");
  const dialogSubList = document.getElementById("dialog-subprojects-list");
  const dialogDesc = document.getElementById("dialog-project-desc");
  const dialogWa = document.getElementById("dialog-project-wa");
  const dialogClose = document.getElementById("dialog-project-close");

  let activeItem = null;
  let activeSubIndex = 0;
  let activeImages = [];
  let activePhotoIndex = 0;

  function renderGallery() {
    if (!dialogImg || !dialogPlaceholder) return;

    const total = activeImages.length;
    if (total === 0) {
      dialogImg.hidden = true;
      dialogPlaceholder.hidden = false;
      if (dialogPrev) dialogPrev.hidden = true;
      if (dialogNext) dialogNext.hidden = true;
      if (dialogCounter) dialogCounter.hidden = true;
      if (dialogThumbs) {
        dialogThumbs.innerHTML = "";
        dialogThumbs.hidden = true;
      }
      return;
    }

    dialogImg.hidden = false;
    dialogPlaceholder.hidden = true;
    dialogImg.src = activeImages[activePhotoIndex];
    dialogImg.alt = `Dokumentasi proyek ${activeItem ? activeItem.title : ""} (${activePhotoIndex + 1} dari ${total})`;

    const hasMultiple = total > 1;
    if (dialogPrev) dialogPrev.hidden = !hasMultiple;
    if (dialogNext) dialogNext.hidden = !hasMultiple;
    if (dialogCounter) {
      dialogCounter.hidden = !hasMultiple;
      dialogCounter.textContent = `${activePhotoIndex + 1} / ${total}`;
    }

    if (dialogThumbs) {
      dialogThumbs.innerHTML = "";
      dialogThumbs.hidden = !hasMultiple;
      if (hasMultiple) {
        activeImages.forEach((src, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "project-dialog__thumb";
          if (idx === activePhotoIndex) btn.classList.add("is-active");
          btn.setAttribute("aria-label", `Tampilkan foto ${idx + 1}`);
          btn.setAttribute("aria-pressed", String(idx === activePhotoIndex));

          const thumbImg = document.createElement("img");
          thumbImg.src = src;
          thumbImg.alt = "";
          thumbImg.width = 72;
          thumbImg.height = 50;
          btn.appendChild(thumbImg);

          btn.addEventListener("click", () => {
            activePhotoIndex = idx;
            renderGallery();
          });
          dialogThumbs.appendChild(btn);
        });
      }
    }
  }

  function renderSubProject(index) {
    if (!activeItem) return;
    const subs = getSubProjects(activeItem);
    const sub = subs[index] || subs[0];
    activeSubIndex = index;

    if (dialogLocation) {
      dialogLocation.textContent = sub.location || activeItem.location || "Bandung";
    }
    if (dialogDesc) {
      dialogDesc.textContent = sub.description || activeItem.description;
    }

    activeImages = Array.isArray(sub.images) && sub.images.length > 0
      ? sub.images
      : getUniquePhotos(activeItem);
    activePhotoIndex = 0;
    renderGallery();

    if (dialogWa) {
      const projectLabel = subs.length > 1
        ? `${activeItem.title} (${sub.name})`
        : activeItem.title;
      dialogWa.href = buildWhatsAppUrl(
        `Halo Nirwana Landscape, saya tertarik berkonsultasi mengenai proyek lanskap seperti ${projectLabel}.`
      );
    }

    if (dialogSubList) {
      dialogSubList.querySelectorAll("button").forEach((btn, idx) => {
        const isCurrent = idx === activeSubIndex;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
    }
  }

  function openProjectDialog(item) {
    if (!dialog || !dialogTitle) return;
    activeItem = item;
    const subs = getSubProjects(item);

    if (dialogTag) dialogTag.textContent = item.badge;
    dialogTitle.textContent = item.title;

    if (dialogSubWrapper && dialogSubList) {
      const showSubProjects = item.group === "arsitek" || subs.length > 1;
      dialogSubWrapper.hidden = !showSubProjects;
      dialogSubList.innerHTML = "";

      if (showSubProjects) {
        subs.forEach((sub, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "project-dialog__subbtn";
          btn.textContent = sub.location ? `${sub.name} · ${sub.location}` : sub.name;
          btn.addEventListener("click", () => renderSubProject(idx));
          dialogSubList.appendChild(btn);
        });
      }
    }

    renderSubProject(0);
    dialog.showModal();
  }

  if (dialog) {
    if (dialogClose) {
      dialogClose.addEventListener("click", () => dialog.close());
    }
    if (dialogPrev) {
      dialogPrev.addEventListener("click", () => {
        if (activeImages.length < 2) return;
        activePhotoIndex = (activePhotoIndex - 1 + activeImages.length) % activeImages.length;
        renderGallery();
      });
    }
    if (dialogNext) {
      dialogNext.addEventListener("click", () => {
        if (activeImages.length < 2) return;
        activePhotoIndex = (activePhotoIndex + 1) % activeImages.length;
        renderGallery();
      });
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

  function createPlaceholderVisual(title) {
    const wrap = document.createElement("div");
    wrap.className = "project-card__placeholder";
    wrap.innerHTML = `
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"></path>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
      </svg>
      <span class="project-card__placeholder-label">Dokumentasi Segera Hadir</span>
    `;
    wrap.setAttribute("aria-label", `Dokumentasi foto ${title} segera hadir`);
    return wrap;
  }

  function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-card__trigger";
    button.setAttribute("aria-label", `Lihat detail proyek ${project.title}`);

    const media = document.createElement("div");
    media.className = "project-card__media";

    const allPhotos = getUniquePhotos(project);
    if (allPhotos.length > 0) {
      const img = document.createElement("img");
      img.src = allPhotos[0];
      img.alt = `Dokumentasi proyek lanskap ${project.title}`;
      img.width = 640;
      img.height = 400;
      img.loading = "lazy";
      media.appendChild(img);

      if (allPhotos.length > 1) {
        const badge = document.createElement("span");
        badge.className = "project-card__count";
        badge.textContent = `${allPhotos.length} Foto`;
        media.appendChild(badge);
      }
    } else {
      media.appendChild(createPlaceholderVisual(project.title));
    }

    const body = document.createElement("div");
    body.className = "project-card__body";

    const meta = document.createElement("div");
    meta.className = "project-card__meta";

    const tag = document.createElement("span");
    tag.className = "project-card__tag";
    tag.textContent = project.badge;

    meta.appendChild(tag);

    if (project.location) {
      const loc = document.createElement("span");
      loc.className = "project-card__location";
      loc.textContent = project.location;
      meta.appendChild(loc);
    }

    const title = document.createElement("h3");
    title.className = "project-card__title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-card__desc";
    desc.textContent = project.description;

    body.append(meta, title, desc);

    const subs = getSubProjects(project);
    if (project.group === "arsitek" && subs.length > 1) {
      const foot = document.createElement("span");
      foot.className = "project-card__subcount";
      foot.textContent = `${subs.length} pilihan proyek · Lihat detail →`;
      body.appendChild(foot);
    }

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
        filtered = projects.filter((item) => item.homeCategory === filter && getUniquePhotos(item).length > 0).slice(0, 3);
      }
    } else {
      if (filter === "all") {
        filtered = projects;
      } else if (filter === "non-arsitek") {
        filtered = projects.filter((item) => item.group === "non-arsitek");
      } else {
        filtered = projects.filter((item) => item.category === filter);
      }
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
