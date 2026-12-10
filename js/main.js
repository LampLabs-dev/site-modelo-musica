/* Renderização das listas e comportamento da página (JS puro, sem dependências).
   Depende do catálogo montado em js/site.js. */

(function () {
  "use strict";

  if (!window.__CLIENTE__) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const escapeMap = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => escapeMap[c]);

  const trackById = new Map(tracks.map((t) => [t.id, t]));
  const accentStyle = (track) => `style="--track-accent:${esc(track.accentColor)}"`;

  function versionSuffix(track) {
    return track.version ? ` <span class="muted">(${esc(track.version)})</span>` : "";
  }

  /* =========================================================
     Preview de áudio (hover nas capas + botão no modal)
     ========================================================= */

  const preview = (() => {
    const audio = new Audio();
    audio.preload = "none";
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const listeners = [];
    let playingId = null;
    let wantPlayId = null;
    let hoverArmed = true;

    function setPlaying(id) {
      playingId = id;
      listeners.forEach((fn) => fn(id));
    }

    audio.addEventListener("ended", () => {
      wantPlayId = null;
      setPlaying(null);
      audio.currentTime = 0;
    });

    function stop() {
      wantPlayId = null;
      audio.pause();
      audio.currentTime = 0;
      setPlaying(null);
    }

    function pause() {
      wantPlayId = null;
      audio.pause();
      setPlaying(null);
    }

    function play(track) {
      if (!track.preview) return;
      if (playingId === track.id && !audio.paused) return;

      audio.muted = false;
      wantPlayId = track.id;
      setPlaying(track.id);

      const nextSrc = new URL(track.preview, window.location.href).href;
      if (audio.src !== nextSrc) {
        audio.src = track.preview;
        audio.currentTime = 0;
      }

      audio.play().catch(() => {
        if (wantPlayId !== track.id) return;
        wantPlayId = null;
        setPlaying(null);
      });
    }

    function toggle(track) {
      if (playingId === track.id || wantPlayId === track.id) {
        pause();
        return;
      }
      play(track);
    }

    function suppressHoverUntilMove() {
      hoverArmed = false;
      window.addEventListener("pointermove", () => (hoverArmed = true), { once: true });
    }

    function onCoverEnter(track) {
      if (!canHover || !hoverArmed) return;
      play(track);
    }

    function onCoverLeave(track) {
      if (!canHover) return;
      if (playingId === track.id || wantPlayId === track.id) stop();
    }

    return {
      play,
      stop,
      toggle,
      suppressHoverUntilMove,
      onCoverEnter,
      onCoverLeave,
      isPlaying: (id) => playingId === id,
      onChange: (fn) => listeners.push(fn),
    };
  })();

  /* =========================================================
     Pilha de overlays (Esc fecha o de cima, Tab fica preso nele)
     ========================================================= */

  const overlays = [];

  function getFocusable(container) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      container,
    ).filter((el) => el.getClientRects().length > 0);
  }

  function openOverlay(el, options) {
    if (overlays.some((entry) => entry.el === el)) return;
    overlays.push({ el, prevFocus: document.activeElement, ...options });
    el.hidden = false;
    document.body.style.overflow = "hidden";
    if (options.initialFocus) requestAnimationFrame(options.initialFocus);
  }

  function closeOverlay(el) {
    const index = overlays.findIndex((entry) => entry.el === el);
    if (index === -1) return;
    const [entry] = overlays.splice(index, 1);
    el.hidden = true;
    if (overlays.length === 0) document.body.style.overflow = "";
    if (entry.prevFocus && document.contains(entry.prevFocus)) {
      entry.prevFocus.focus({ preventScroll: true });
    }
  }

  const isOpen = (el) => overlays.some((entry) => entry.el === el);

  window.addEventListener(
    "keydown",
    (event) => {
      const top = overlays[overlays.length - 1];
      if (!top) return;

      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        top.close();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable(top.panel);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !top.panel.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !top.panel.contains(active))) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (top.onKey) top.onKey(event);
    },
    true,
  );

  function bindCloseButtons(el, close) {
    el.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) close();
    });
  }

  /* =========================================================
     Modal de plataformas (smart link)
     ========================================================= */

  const smartEl = $("#smart-link");
  const smartPanel = $("#smart-panel");
  let selectedTrack = null;

  function trackMetaMarkup(track, titleId, compact, showVersion) {
    return `
      <div class="track-meta-block${compact ? " track-meta-block--compact" : ""}">
        <p class="meta-artist">${esc(artist.name)}</p>
        <h3 id="${titleId}" class="meta-title">${esc(track.title)}${showVersion ? versionSuffix(track) : ""}</h3>
        <p class="meta-line">
          <span class="meta-genre">${esc(getGenreLabel(track.genre))}</span><span class="dot" aria-hidden="true">·</span><span>Single</span>${
            track.releaseDate
              ? `<span class="dot" aria-hidden="true">·</span><span>${formatReleaseDate(track.releaseDate)}</span>`
              : ""
          }
        </p>
      </div>`;
  }

  function previewButtonContent(playing) {
    return playing
      ? `${icon("pause")}<span>Pausar preview</span>`
      : `${icon("play", "icon-play")}<span>Ouvir preview</span>`;
  }

  function platformListMarkup(track) {
    return platformOrder
      .map((platform) => {
        const href = track.platforms[platform.id];
        const inner = `${icon(platform.id)}<span class="platform-name truncate">${platform.label}</span>`;
        if (href) {
          return `<li><a class="platform-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}<span class="platform-cta">Ouvir</span></a></li>`;
        }
        return `<li><div class="platform-link is-static">${inner}<span class="platform-cta">Em breve</span></div></li>`;
      })
      .join("");
  }

  function renderSmartLink(track) {
    const versions = getTrackVersions(track);
    const showVersion = versions.length < 2;
    const playing = preview.isPlaying(track.id);
    const cover = esc(track.cover);
    const coverAlt = `Capa de ${esc(track.title)}`;
    const close = `<button type="button" class="close-btn" data-close aria-label="Fechar">${icon("close")}</button>`;

    const tabs =
      versions.length >= 2
        ? `<div class="version-tabs" role="tablist" aria-label="Versões">${versions
            .map(
              (v) =>
                `<button type="button" role="tab" class="version-tab" aria-selected="${v.id === track.id}" data-track="${v.id}">${esc(getVersionLabel(v))}</button>`,
            )
            .join("")}</div>`
        : "";

    smartPanel.style.setProperty("--track-accent", track.accentColor);
    smartPanel.innerHTML = `
      <div class="sheet-handle"></div>
      ${tabs}
      <div class="smart-mobile">
        <div class="blur-bg" aria-hidden="true">
          <img src="${cover}" alt="" />
          <div class="layer smart-mobile-shade"></div>
          <div class="layer smart-mobile-glow"></div>
        </div>
        <div class="smart-mobile-row">
          <div class="smart-mobile-cover"><img src="${cover}" alt="${coverAlt}" /></div>
          <div class="smart-mobile-info">${trackMetaMarkup(track, "smart-link-title", true, showVersion)}${close}</div>
        </div>
      </div>
      <div class="smart-desktop">
        <div class="smart-desktop-art">
          <div class="blur-bg" aria-hidden="true">
            <img src="${cover}" alt="" />
            <div class="layer smart-desktop-shade"></div>
            <div class="layer smart-desktop-glow"></div>
          </div>
          <div class="smart-desktop-cover-wrap">
            <div class="smart-desktop-cover"><img src="${cover}" alt="${coverAlt}" /></div>
          </div>
        </div>
        <div class="smart-desktop-info">
          <div class="smart-desktop-top">${trackMetaMarkup(track, "smart-link-title-desktop", false, showVersion)}${close}</div>
          <button type="button" class="preview-btn preview-btn--desktop" data-preview-btn${track.preview ? "" : " hidden"}>${previewButtonContent(playing)}</button>
        </div>
      </div>
      <div class="smart-body">
        <button type="button" class="preview-btn preview-btn--mobile" data-preview-btn${track.preview ? "" : " hidden"}>${previewButtonContent(playing)}</button>
        <p class="platform-label">Ouça nas plataformas</p>
        <ul class="platform-list">${platformListMarkup(track)}</ul>
      </div>`;
  }

  function updatePreviewButtons() {
    if (!selectedTrack) return;
    const playing = preview.isPlaying(selectedTrack.id);
    $$("[data-preview-btn]", smartPanel).forEach((btn) => {
      btn.innerHTML = previewButtonContent(playing);
    });
  }

  preview.onChange(updatePreviewButtons);

  function openPlatforms(track) {
    const tabs = $(".version-tabs", smartPanel);
    const tabsScroll = tabs ? tabs.scrollLeft : 0;
    const focusedTab = document.activeElement && document.activeElement.closest(".version-tab");

    selectedTrack = track;
    renderSmartLink(track);

    if (isOpen(smartEl)) {
      const newTabs = $(".version-tabs", smartPanel);
      if (newTabs) newTabs.scrollLeft = tabsScroll;
      if (focusedTab) {
        const tab = $(`.version-tab[data-track="${track.id}"]`, smartPanel);
        if (tab) tab.focus({ preventScroll: true });
      }
    } else {
      openOverlay(smartEl, {
        panel: smartPanel,
        close: closePlatforms,
        initialFocus: () => {
          const btn = $$("[data-preview-btn]", smartPanel).find((b) => b.getClientRects().length > 0);
          if (btn) btn.focus();
        },
      });
    }

    preview.play(track);
  }

  function closePlatforms() {
    selectedTrack = null;
    preview.suppressHoverUntilMove();
    preview.stop();
    closeOverlay(smartEl);
  }

  bindCloseButtons(smartEl, closePlatforms);

  smartPanel.addEventListener("click", (event) => {
    if (event.target.closest("[data-preview-btn]") && selectedTrack) {
      preview.toggle(selectedTrack);
    }
  });

  /* Qualquer elemento com data-track abre o modal daquela faixa. */
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-track]");
    if (!trigger) return;
    const track = trackById.get(trigger.dataset.track);
    if (track) openPlatforms(track);
  });

  /* =========================================================
     Header: redes, menu mobile, busca, scroll-spy
     ========================================================= */

  const header = $("#site-header");
  const menuToggle = $("#menu-toggle");
  const menuWrap = $("#mobile-menu-wrap");
  const menuNav = $("#mobile-menu");
  const searchButton = $("#search-open");
  let menuOpen = false;

  searchButton.innerHTML = icon("search");
  menuToggle.innerHTML = icon("menu", "icon-menu") + icon("close", "icon-close");
  $("#hero-scroll").insertAdjacentHTML("beforeend", icon("chevronDown"));

  function socialMarkup(social, variant) {
    const cls = variant === "header" ? "icon-btn" : "footer-social";
    if (social.href) {
      return `<a class="${cls}" href="${esc(social.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.label)}">${icon(social.id)}</a>`;
    }
    return `<span class="${cls} is-disabled" title="${esc(social.label)} — em breve" aria-label="${esc(social.label)} em breve">${icon(social.id)}</span>`;
  }

  const activeSocials = artist.socials.filter((s) => s.href);
  const pendingSocials = artist.socials.filter((s) => !s.href);
  $("#header-socials").innerHTML = [...activeSocials, ...pendingSocials]
    .map((s) => socialMarkup(s, "header"))
    .join("");
  $("#footer-socials").innerHTML = artist.socials.map((s) => socialMarkup(s, "footer")).join("");

  function setMenu(open) {
    menuOpen = open;
    menuWrap.classList.toggle("is-open", open);
    menuNav.setAttribute("aria-hidden", String(!open));
    menuNav.inert = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  menuToggle.addEventListener("click", () => setMenu(!menuOpen));
  $("#header-logo").addEventListener("click", () => setMenu(false));
  $$("a", menuNav).forEach((link) => link.addEventListener("click", () => setMenu(false)));

  window.addEventListener("pointerdown", (event) => {
    if (menuOpen && !header.contains(event.target)) setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (menuOpen && window.matchMedia("(min-width: 640px)").matches) setMenu(false);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) setMenu(false);

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setMenu(false);
      openSearch();
    }
  });

  /* Scroll-spy: destaca o link da seção visível. */
  const sectionIds = ["topo", "musicas", "agenda", "playlists", "sobre"];
  const headerLogo = $("#header-logo");

  function setActiveSection(id) {
    $$("[data-section-link]").forEach((link) => {
      const active = link.dataset.sectionLink === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    const atHero = id === "topo";
    headerLogo.classList.toggle("is-active", atHero);
    if (atHero) headerLogo.setAttribute("aria-current", "true");
    else headerLogo.removeAttribute("aria-current");
  }

  setActiveSection("topo");

  const ratios = new Map();
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      }
      let bestId = "topo";
      let bestRatio = -1;
      for (const id of sectionIds) {
        const ratio = ratios.get(id) || 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      if (bestRatio > 0) setActiveSection(bestId);
      else if (window.scrollY < 80) setActiveSection("topo");
    },
    { rootMargin: "-18% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.55, 0.75] },
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* =========================================================
     Busca (Ctrl+K)
     ========================================================= */

  const searchEl = $("#search");
  const searchPanel = $(".search-panel", searchEl);
  const searchInput = $("#search-input");
  const searchLabel = $("#search-label");
  const searchResultsWrap = $("#search-results-wrap");
  let searchResults = [];
  let searchActive = 0;

  $("#search-bar-icon").innerHTML = icon("search");
  $(".search-close", searchEl).innerHTML = icon("close");

  function renderSearch() {
    const query = searchInput.value;
    const suggestions = query.trim().length === 0;
    searchResults = searchTracks(query, 10);

    searchLabel.innerHTML = suggestions
      ? "Sugestões"
      : `Resultados<span class="count">${searchResults.length}</span>`;

    if (searchResults.length === 0) {
      searchResultsWrap.innerHTML = `<p class="search-empty">Nenhuma faixa encontrada para “${esc(query.trim())}”.</p>`;
      return;
    }

    searchResultsWrap.innerHTML = `<ul id="search-results" role="listbox" class="search-results">${searchResults
      .map((track, index) => {
        const active = index === searchActive;
        return `<li role="option" aria-selected="${active}">
          <button type="button" class="search-item${active ? " is-active" : ""}" data-search-index="${index}" ${accentStyle(track)}>
            <span class="search-thumb"><img src="${esc(track.cover)}" alt="" loading="lazy" /></span>
            <span class="search-text">
              <span class="search-title truncate">${esc(track.title)}${versionSuffix(track)}</span>
              <span class="search-meta truncate"><span class="search-genre">${esc(getGenreLabel(track.genre))}</span><span class="dot" aria-hidden="true">·</span>${esc(getVersionLabel(track))}<span class="dot" aria-hidden="true">·</span>${
                track.releaseDate ? formatShortReleaseDate(track.releaseDate) : "Em breve"
              }</span>
            </span>
            <span class="search-open-label">Abrir</span>
          </button>
        </li>`;
      })
      .join("")}</ul>`;
  }

  function setSearchActive(index) {
    searchActive = index;
    $$(".search-item", searchResultsWrap).forEach((item, i) => {
      const active = i === index;
      item.classList.toggle("is-active", active);
      item.parentElement.setAttribute("aria-selected", String(active));
      if (active) item.scrollIntoView({ block: "nearest" });
    });
  }

  function selectSearchResult(track) {
    closeSearch();
    openPlatforms(track);
  }

  function openSearch() {
    if (isOpen(searchEl)) {
      searchInput.focus();
      return;
    }
    searchInput.value = "";
    searchActive = 0;
    renderSearch();
    searchButton.setAttribute("aria-expanded", "true");
    openOverlay(searchEl, {
      panel: searchPanel,
      close: closeSearch,
      initialFocus: () => searchInput.focus(),
      onKey: (event) => {
        const count = searchResults.length;
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setSearchActive(count === 0 ? 0 : (searchActive + 1) % count);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setSearchActive(count === 0 ? 0 : (searchActive - 1 + count) % count);
        } else if (event.key === "Enter") {
          const track = searchResults[searchActive];
          if (!track) return;
          event.preventDefault();
          selectSearchResult(track);
        }
      },
    });
  }

  function closeSearch() {
    searchButton.setAttribute("aria-expanded", "false");
    closeOverlay(searchEl);
  }

  searchButton.addEventListener("click", () => {
    setMenu(false);
    openSearch();
  });

  bindCloseButtons(searchEl, closeSearch);

  searchInput.addEventListener("input", () => {
    searchActive = 0;
    renderSearch();
  });

  searchResultsWrap.addEventListener("mouseover", (event) => {
    const item = event.target.closest(".search-item");
    if (item) {
      const index = Number(item.dataset.searchIndex);
      if (index !== searchActive) setSearchActive(index);
    }
  });

  searchResultsWrap.addEventListener("click", (event) => {
    const item = event.target.closest(".search-item");
    if (item) selectSearchResult(searchResults[Number(item.dataset.searchIndex)]);
  });

  /* =========================================================
     Hero: últimos lançamentos
     ========================================================= */

  const recent = getRecentDrops(2);
  if (recent.length > 0) {
    $("#hero-recent-list").innerHTML = recent
      .map((track, index) => {
        const isLatest = index === 0;
        return `<li>
          <button type="button" class="drop-row drop-row--hero" data-track="${track.id}" ${accentStyle(track)}>
            <span class="drop-bar" aria-hidden="true"></span>
            <span class="drop-thumb"><img src="${esc(track.cover)}" alt="" ${isLatest ? 'fetchpriority="high"' : 'loading="lazy"'} /></span>
            <span class="drop-text">
              <span class="drop-title truncate">${esc(track.title)}</span>
              <span class="drop-version truncate">${esc(getVersionLabel(track))}</span>
              ${track.releaseDate ? `<span class="drop-date">${formatShortReleaseDate(track.releaseDate)}</span>` : ""}
            </span>
            <span class="drop-status${isLatest ? " is-new" : ""}">${isLatest ? "Novo" : "Disponível"}</span>
          </button>
        </li>`;
      })
      .join("");
    $("#hero-recent").hidden = false;
  }

  /* =========================================================
     Discografia: fileiras por gênero
     ========================================================= */

  function trackCardMarkup(track) {
    const alt = `Capa de ${track.title}${track.version ? ` (${track.version})` : ""}`;
    return `<li>
      <button type="button" class="track-card" data-track="${track.id}" ${accentStyle(track)}>
        <span class="track-cover">
          <img src="${esc(track.cover)}" alt="${esc(alt)}" loading="lazy" decoding="async" draggable="false" />
          <span class="track-cover-veil"></span>
          <span class="track-play"><span class="track-play-btn">${icon("play")}</span></span>
        </span>
        <span class="track-meta">
          <span class="track-title">${esc(track.title)}${versionSuffix(track)}</span>
          <span class="track-date">${track.releaseDate ? formatReleaseDate(track.releaseDate) : "Em breve"}</span>
        </span>
      </button>
    </li>`;
  }

  $("#discography").innerHTML = genreOrder
    .map((genre) => {
      const genreTracks = getTracksByGenre(genre.id);

      if (genreTracks.length === 0) {
        return `<div class="gutter">
          <div class="row-head">
            <h3 class="row-label">${esc(genre.label)}</h3>
            <p class="row-count">Em breve</p>
          </div>
          <div class="row-empty">Novas faixas de ${esc(genre.label)} em preparação.</div>
        </div>`;
      }

      return `<div class="genre-row" data-row>
        <div class="row-head gutter">
          <h3 class="row-label">${esc(genre.label)}</h3>
          <p class="row-count">${genreTracks.length} ${genreTracks.length === 1 ? "faixa" : "faixas"}</p>
        </div>
        <div class="row-wrap">
          <ul class="row-scroller">${genreTracks.map(trackCardMarkup).join("")}</ul>
          <div class="row-edge row-edge--prev" aria-hidden="true" hidden>
            <button type="button" tabindex="-1" aria-label="Ver faixas anteriores de ${esc(genre.label)}" data-scroll="-1">${rowChevron("left")}</button>
          </div>
          <div class="row-edge row-edge--next" aria-hidden="true" hidden>
            <button type="button" tabindex="-1" aria-label="Ver mais faixas de ${esc(genre.label)}" data-scroll="1">${rowChevron("right")}</button>
          </div>
        </div>
      </div>`;
    })
    .join("");

  function setupRow(row) {
    const scroller = $(".row-scroller", row);
    const prev = $(".row-edge--prev", row);
    const next = $(".row-edge--next", row);

    function updateEdges() {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      prev.hidden = !(scroller.scrollLeft > 8);
      next.hidden = !(scroller.scrollLeft < maxScroll - 8);
    }

    updateEdges();
    scroller.addEventListener("scroll", updateEdges, { passive: true });
    new ResizeObserver(updateEdges).observe(scroller);

    $$("[data-scroll]", row).forEach((button) => {
      button.addEventListener("click", () => {
        scroller.scrollBy({
          left: Number(button.dataset.scroll) * scroller.clientWidth * 0.85,
          behavior: "smooth",
        });
      });
    });

    /* Arrastar com o mouse; clique só vale se não houve arraste. */
    let drag = null;
    let suppressClick = false;

    scroller.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, startX: event.clientX, startScroll: scroller.scrollLeft, moved: false };
    });

    scroller.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const delta = event.clientX - drag.startX;
      if (!drag.moved) {
        // Captura só depois de um arraste real — capturar cedo engolia cliques.
        if (Math.abs(delta) < 12) return;
        drag.moved = true;
        scroller.setPointerCapture(event.pointerId);
      }
      scroller.scrollLeft = drag.startScroll - delta;
    });

    function endDrag(event) {
      if (!drag || drag.id !== event.pointerId) return;
      if (drag.moved) suppressClick = true;
      if (scroller.hasPointerCapture(event.pointerId)) scroller.releasePointerCapture(event.pointerId);
      drag = null;
    }

    scroller.addEventListener("pointerup", endDrag);
    scroller.addEventListener("pointercancel", endDrag);
    scroller.addEventListener(
      "click",
      (event) => {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      },
      true,
    );

    /* Preview no hover (desktop), exceto com o modal aberto. */
    $$(".track-card", row).forEach((card) => {
      const track = trackById.get(card.dataset.track);
      card.addEventListener("mouseenter", () => {
        if (!selectedTrack) preview.onCoverEnter(track);
      });
      card.addEventListener("mouseleave", () => {
        if (!selectedTrack) preview.onCoverLeave(track);
      });
    });
  }

  $$("[data-row]").forEach(setupRow);

  /* =========================================================
     Agenda
     ========================================================= */

  const MOBILE_PREVIEW_COUNT = 4;
  const statusLabel = { available: "Disponível", next: "Próxima", soon: "Em breve", tba: "A definir" };
  // Próxima → em breve → a definir → já lançadas (mais novas primeiro).
  const statusRank = { next: 0, soon: 1, tba: 2, available: 3 };
  const agendaStatuses = getAgendaStatuses();
  const agendaTabs = $("#agenda-tabs");
  const agendaList = $("#agenda-list");
  let agendaFilter = "all";
  let agendaExpanded = false;

  const genreFilters = [{ id: "all", label: "Todas" }, ...genreOrder];

  agendaTabs.innerHTML = genreFilters
    .map(
      (filter) =>
        `<button type="button" role="tab" class="agenda-tab" data-filter="${filter.id}" aria-selected="${filter.id === agendaFilter}">${esc(filter.label)}</button>`,
    )
    .join("");

  agendaTabs.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-filter]");
    if (!tab) return;
    agendaFilter = tab.dataset.filter;
    agendaExpanded = false;
    $$("[data-filter]", agendaTabs).forEach((t) =>
      t.setAttribute("aria-selected", String(t === tab)),
    );
    renderAgenda();
  });

  function renderAgenda() {
    const visible = getReleaseSchedule()
      .filter((track) => agendaFilter === "all" || track.genre === agendaFilter)
      .sort((a, b) => {
        const aStatus = agendaStatuses.get(a.id) || "tba";
        const bStatus = agendaStatuses.get(b.id) || "tba";
        const byStatus = statusRank[aStatus] - statusRank[bStatus];
        if (byStatus !== 0) return byStatus;
        if (!a.releaseDate && !b.releaseDate) return 0;
        if (!a.releaseDate) return 1;
        if (!b.releaseDate) return -1;
        return aStatus === "available"
          ? b.releaseDate.localeCompare(a.releaseDate)
          : a.releaseDate.localeCompare(b.releaseDate);
      });

    if (visible.length === 0) {
      agendaList.innerHTML = `<p class="agenda-empty">Nenhuma faixa nesse filtro.</p>`;
      return;
    }

    const needsToggle = visible.length > MOBILE_PREVIEW_COUNT;

    const items = visible
      .map((track, index) => {
        const status = agendaStatuses.get(track.id) || "tba";
        const collapsed = needsToggle && !agendaExpanded && index >= MOBILE_PREVIEW_COUNT;
        return `<li${collapsed ? ' class="is-collapsed"' : ""}>
          <button type="button" class="drop-row drop-row--agenda" data-status="${status}" data-track="${track.id}" ${accentStyle(track)}>
            <span class="drop-bar" aria-hidden="true"></span>
            <span class="drop-thumb"><img src="${esc(track.cover)}" alt="" loading="lazy" decoding="async" /></span>
            <span class="drop-text">
              <span class="drop-title truncate">${esc(track.title)}</span>
              <span class="drop-version truncate">${esc(getVersionLabel(track))}</span>
              <span class="drop-date">${track.releaseDate ? formatShortReleaseDate(track.releaseDate) : "A definir"}</span>
            </span>
            <span class="drop-status">${statusLabel[status]}</span>
          </button>
        </li>`;
      })
      .join("");

    agendaList.innerHTML = `<ul class="agenda-grid">${items}</ul>${
      needsToggle
        ? `<button type="button" class="agenda-more" aria-expanded="${agendaExpanded}">${agendaExpanded ? "Ver menos" : "Ver mais"}</button>`
        : ""
    }`;
  }

  agendaList.addEventListener("click", (event) => {
    if (!event.target.closest(".agenda-more")) return;
    agendaExpanded = !agendaExpanded;
    renderAgenda();
  });

  renderAgenda();

  /* =========================================================
     Playlists
     ========================================================= */

  const featuredPlaylist = artist.playlists.find((p) => p.featured);
  const genrePlaylists = artist.playlists.filter((p) => !p.featured);
  const playlistById = new Map(artist.playlists.map((p) => [p.id, p]));

  function playlistCoverMarkup(playlist) {
    if (playlist.cover) {
      return `<img src="${esc(playlist.cover)}" alt="Capa de ${esc(playlist.name)}" loading="lazy" decoding="async" />`;
    }
    return `<span class="playlist-placeholder">${esc(playlist.genre)}</span>`;
  }

  if (featuredPlaylist && playlistIsReady(featuredPlaylist)) {
    $("#playlists-featured").innerHTML = `<div class="gutter">
      <button type="button" class="featured-playlist" data-playlist="${featuredPlaylist.id}" aria-haspopup="dialog" aria-label="${esc(featuredPlaylist.name)} — escolher plataforma">
        <span class="featured-cover">${playlistCoverMarkup(featuredPlaylist)}<span class="featured-cover-shade"></span></span>
        <span class="featured-body">
          <span>
            <span class="featured-genre">${esc(featuredPlaylist.genre)}</span>
            <span class="featured-name">${esc(featuredPlaylist.name)}</span>
            <span class="featured-desc">${esc(featuredPlaylist.description)}</span>
          </span>
          <span class="featured-cta">${icon("play")}Ouvir playlist</span>
        </span>
      </button>
    </div>`;
  }

  $("#playlists-genres").hidden = genrePlaylists.length === 0;
  $("#playlists-count").textContent = `${genrePlaylists.length} ${genrePlaylists.length === 1 ? "lista" : "listas"}`;

  $("#playlists-row").innerHTML = genrePlaylists
    .map((playlist) => {
      const ready = playlistIsReady(playlist);
      const body = `
        <span class="playlist-tile-cover">
          ${playlistCoverMarkup(playlist)}
          <span class="playlist-tile-shade"></span>
          <span class="playlist-tile-label">${icon("play")}${ready ? "Ouvir" : "Em breve"}</span>
        </span>
        <span class="playlist-tile-meta">
          <span class="playlist-tile-genre">${esc(playlist.genre)}</span>
          <span class="playlist-tile-name">${esc(playlist.name)}</span>
        </span>`;
      return ready
        ? `<li><button type="button" class="playlist-tile" data-playlist="${playlist.id}" aria-haspopup="dialog" aria-label="${esc(playlist.name)} — escolher plataforma">${body}</button></li>`
        : `<li><div class="playlist-tile is-static" aria-label="${esc(playlist.name)} — em breve">${body}</div></li>`;
    })
    .join("");

  const pickerEl = $("#playlist-picker");
  const pickerPanel = $("#picker-panel");

  function openPlaylistPicker(playlist) {
    const links = [
      playlist.spotify && { id: "spotify", label: "Spotify", href: playlist.spotify },
      playlist.youtube && { id: "youtube", label: "YouTube", href: playlist.youtube },
    ].filter(Boolean);

    pickerPanel.innerHTML = `
      <div class="sheet-handle"></div>
      <div class="picker-head">
        <div class="picker-cover">${playlistCoverMarkup(playlist)}</div>
        <div class="picker-info">
          <p class="picker-genre">${esc(playlist.genre)}</p>
          <h3 id="playlist-picker-title" class="picker-title">${esc(playlist.name)}</h3>
          <p class="picker-question">Onde você quer ouvir?</p>
        </div>
        <button type="button" class="close-btn" data-close aria-label="Fechar">${icon("close")}</button>
      </div>
      <div class="picker-links platform-list">
        <p class="platform-label">Abrir em</p>
        ${links
          .map(
            (link) =>
              `<a class="platform-link" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${icon(link.id)}<span class="platform-name truncate">${link.label}</span><span class="platform-cta">Ouvir</span></a>`,
          )
          .join("")}
      </div>`;

    openOverlay(pickerEl, {
      panel: pickerPanel,
      close: closePlaylistPicker,
      initialFocus: () => {
        const first = $("a[href]", pickerPanel);
        if (first) first.focus();
      },
    });
  }

  function closePlaylistPicker() {
    closeOverlay(pickerEl);
  }

  bindCloseButtons(pickerEl, closePlaylistPicker);

  $("#playlists").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-playlist]");
    if (!trigger) return;
    const playlist = playlistById.get(trigger.dataset.playlist);
    if (playlist) openPlaylistPicker(playlist);
  });
})();
