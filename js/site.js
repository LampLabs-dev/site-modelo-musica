/* Lê window.__CLIENTE__ (js/cliente.js), monta o catálogo e aplica os dados fixos da página.
   A renderização das listas e o comportamento ficam em js/main.js. */

const platformOrder = [
  { id: "youtube", label: "YouTube" },
  { id: "youtubeMusic", label: "YouTube Music" },
  { id: "spotify", label: "Spotify" },
  { id: "appleMusic", label: "Apple Music" },
  { id: "deezer", label: "Deezer" },
  { id: "amazonMusic", label: "Amazon Music" },
  { id: "tidal", label: "TIDAL" },
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram" },
];

const socialLabels = {
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok",
  spotify: "Spotify",
};

const cliente = window.__CLIENTE__;

if (!cliente) {
  const banner = document.createElement("div");
  banner.setAttribute("role", "alert");
  banner.style.cssText =
    "position:fixed;inset:auto 1rem 1rem;z-index:9999;background:#e20600;color:#fff;padding:0.85rem 1rem;border-radius:0.6rem;font:500 0.95rem/1.4 system-ui,sans-serif;max-width:28rem;";
  banner.textContent =
    "Não foi possível carregar os dados do artista. Confira se js/cliente.js existe e não tem erro de digitação.";
  document.body.appendChild(banner);
  throw new Error("window.__CLIENTE__ não definido");
}

/* ---------- Catálogo ---------- */

const genreOrder = (cliente.generos || []).map((g) => ({ id: g.id, label: g.label }));
const timeZone = (cliente.site && cliente.site.fusoHorario) || "America/Sao_Paulo";

function getGenreLabel(genre) {
  const item = genreOrder.find((g) => g.id === genre);
  return item ? item.label : genre;
}

/** "trap, pop e pagode" — para bio e textos de playlist. */
function getGenreListCopy(options) {
  const capitalize = options && options.capitalize;
  const labels = genreOrder.map((g) => (capitalize ? g.label : g.label.toLowerCase()));
  if (labels.length <= 1) return labels[0] || "";
  if (labels.length === 2) return `${labels[0]} e ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")} e ${labels[labels.length - 1]}`;
}

/** Troca {generos} / {Generos} pela lista de gêneros. */
function fillText(text) {
  return String(text || "")
    .replace(/\{Generos\}/g, getGenreListCopy({ capitalize: true }))
    .replace(/\{generos\}/g, getGenreListCopy());
}

const tracks = (cliente.faixas || []).map((faixa) => {
  const platforms = Object.fromEntries(platformOrder.map((p) => [p.id, null]));
  if (faixa.youtubeId) {
    platforms.youtube = `https://www.youtube.com/watch?v=${faixa.youtubeId}`;
    platforms.youtubeMusic = `https://music.youtube.com/watch?v=${faixa.youtubeId}`;
  }
  for (const [id, url] of Object.entries(faixa.plataformas || {})) {
    if (id in platforms) platforms[id] = url || null;
  }

  return {
    id: faixa.id,
    title: faixa.titulo,
    version: faixa.versao || undefined,
    genre: faixa.genero,
    cover: faixa.capa,
    featured: Boolean(faixa.destaque),
    releaseDate: faixa.lancamento || undefined,
    preview: faixa.preview || "",
    accentColor: faixa.cor || cliente.site.corDestaque || "#e20600",
    platforms,
  };
});

const artist = {
  name: cliente.artista.nome,
  legalName: cliente.artista.nomeLegal || cliente.artista.nome,
  email: cliente.artista.email || "",
  playlists: (cliente.playlists || []).map((p) => ({
    id: p.id,
    name: p.nome,
    genre: p.genero,
    description: fillText(p.descricao),
    youtube: p.youtube || null,
    spotify: p.spotify || null,
    cover: p.capa || null,
    featured: Boolean(p.destaque),
  })),
  socials: (cliente.redes || [])
    .filter((r) => socialLabels[r.id])
    .map((r) => ({ id: r.id, label: socialLabels[r.id], href: r.url || null })),
};

/* ---------- Helpers ---------- */

function playlistIsReady(playlist) {
  return Boolean(playlist.youtube || playlist.spotify);
}

function formatReleaseDate(iso) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

function formatShortReleaseDate(iso) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

/** Dia do calendário no fuso do site como YYYY-MM-DD. */
function getTodayIso(today = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(today);
}

function versionRank(track) {
  if (!track.version) return 0;
  const version = track.version.trim().toLowerCase();
  // Oficial → versão de gênero → alternativa de gênero → alternativa genérica → outras
  if (version === "versão alternativa") return 3;
  if (/^versão .+ alternativa$/.test(version)) return 2;
  if (/^versão .+/.test(version)) return 1;
  return 4;
}

function compareReleaseDate(a, b) {
  if (!a.releaseDate && !b.releaseDate) return 0;
  if (!a.releaseDate) return 1;
  if (!b.releaseDate) return -1;
  return a.releaseDate.localeCompare(b.releaseDate);
}

function getVersionLabel(track) {
  return track.version || "Oficial";
}

/** Últimos lançamentos (dia no fuso do site). */
function getRecentDrops(limit = 2, today = new Date()) {
  const todayIso = getTodayIso(today);
  return tracks
    .filter((t) => t.releaseDate && t.releaseDate <= todayIso)
    .sort((a, b) => {
      const byDate = b.releaseDate.localeCompare(a.releaseDate);
      if (byDate !== 0) return byDate;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return versionRank(b) - versionRank(a);
    })
    .slice(0, limit);
}

/** Todas as faixas com o mesmo título (oficial primeiro). */
function getTrackVersions(track) {
  return tracks
    .filter((t) => t.title === track.title)
    .sort((a, b) => versionRank(a) - versionRank(b) || compareReleaseDate(a, b));
}

function getTracksByGenre(genre) {
  return tracks
    .filter((t) => t.genre === genre)
    .sort((a, b) => {
      if (!a.releaseDate && !b.releaseDate) return 0;
      if (!a.releaseDate) return 1;
      if (!b.releaseDate) return -1;
      return b.releaseDate.localeCompare(a.releaseDate);
    });
}

function normalizeSearch(value) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

/** Busca local por título, versão e gênero. Mais novas primeiro em caso de empate. */
function searchTracks(query, limit = 12) {
  const needle = normalizeSearch(query);
  if (!needle) return getRecentDrops(Math.min(limit, 6));

  return tracks
    .map((track) => {
      const title = normalizeSearch(track.title);
      const version = normalizeSearch(track.version || "oficial");
      const genre = getGenreLabel(track.genre).toLowerCase();
      const haystack = `${title} ${version} ${genre}`;

      let score = 0;
      if (title === needle) score = 100;
      else if (title.startsWith(needle)) score = 80;
      else if (title.includes(needle)) score = 60;
      else if (version.includes(needle)) score = 40;
      else if (haystack.includes(needle)) score = 25;
      else return null;

      return { track, score };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.track.releaseDate || "").localeCompare(a.track.releaseDate || "");
    })
    .slice(0, limit)
    .map((item) => item.track);
}

/** Linha do tempo completa: datadas primeiro, depois a definir. */
function getReleaseSchedule() {
  return [...tracks].sort(compareReleaseDate);
}

/**
 * Status da agenda: só o primeiro lançamento futuro é "next";
 * os seguintes são "soon"; sem data é "tba".
 */
function getAgendaStatuses(today = new Date()) {
  const todayIso = getTodayIso(today);
  const statuses = new Map();
  let assignedNext = false;

  for (const track of getReleaseSchedule()) {
    if (!track.releaseDate) {
      statuses.set(track.id, "tba");
    } else if (track.releaseDate <= todayIso) {
      statuses.set(track.id, "available");
    } else if (!assignedNext) {
      statuses.set(track.id, "next");
      assignedNext = true;
    } else {
      statuses.set(track.id, "soon");
    }
  }

  return statuses;
}

/* ---------- Dados fixos da página (head, textos, imagens) ---------- */

(function applyCliente() {
  const { site = {}, imagens = {}, textos = {} } = cliente;
  const dominio = site.dominio || "";
  const absUrl = (path) => {
    if (!path) return "";
    try {
      return new URL(path, dominio || window.location.href).href;
    } catch {
      return path;
    }
  };

  const setAttr = (selector, attr, value) => {
    document.querySelectorAll(selector).forEach((el) => el.setAttribute(attr, value || ""));
  };
  const bindText = (name, value) => {
    document.querySelectorAll(`[data-bind="${name}"]`).forEach((el) => {
      el.textContent = value || "";
    });
  };

  if (site.corDestaque) {
    document.documentElement.style.setProperty("--accent", site.corDestaque);
  }

  const descricao = fillText(site.descricao);
  const descricaoShare = fillText(site.descricaoCompartilhamento || site.descricao);
  const titulo = site.titulo || artist.name;
  const ogImage = absUrl(imagens.compartilhamento);

  document.title = titulo;
  setAttr('meta[name="description"]', "content", descricao);
  setAttr('meta[name="author"]', "content", artist.legalName);
  setAttr('link[rel="canonical"]', "href", dominio);
  setAttr('meta[property="og:title"]', "content", titulo);
  setAttr('meta[property="og:description"]', "content", descricaoShare);
  setAttr('meta[property="og:url"]', "content", dominio);
  setAttr('meta[property="og:site_name"]', "content", artist.name);
  setAttr('meta[property="og:image"]', "content", ogImage);
  setAttr('meta[property="og:image:alt"]', "content", artist.name);
  setAttr('meta[name="twitter:title"]', "content", titulo);
  setAttr('meta[name="twitter:description"]', "content", descricaoShare);
  setAttr('meta[name="twitter:image"]', "content", ogImage);
  setAttr('meta[name="twitter:image:alt"]', "content", artist.name);
  if (imagens.favicon) setAttr('link[rel="icon"][sizes="any"]', "href", imagens.favicon);
  if (imagens.appleIcon) {
    setAttr('link[rel="icon"][type="image/png"]', "href", imagens.appleIcon);
    setAttr('link[rel="apple-touch-icon"]', "href", imagens.appleIcon);
  }

  const jsonLd = document.getElementById("schema-jsonld");
  if (jsonLd) {
    jsonLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      name: artist.name,
      url: dominio || undefined,
      image: ogImage || undefined,
      email: artist.email || undefined,
      genre: genreOrder.map((g) => g.label),
      sameAs: artist.socials.map((s) => s.href).filter(Boolean),
    });
  }

  if (imagens.icone) setAttr('[data-bind="icone"]', "src", imagens.icone);
  if (imagens.logo) setAttr('[data-bind="logo"]', "src", imagens.logo);
  if (imagens.fundoHero) setAttr('[data-bind="fundo-hero"]', "src", imagens.fundoHero);
  setAttr('[data-bind="icone"]', "alt", artist.name);
  setAttr('[data-bind="logo"]', "alt", artist.name);
  setAttr('[data-bind="home-link"]', "aria-label", `${artist.name} — início`);

  bindText("hero-titulo", textos.heroTitulo);
  bindText("discografia-eyebrow", textos.discografiaEyebrow);
  bindText("discografia-titulo", textos.discografiaTitulo);
  bindText("agenda-eyebrow", textos.agendaEyebrow);
  bindText("agenda-titulo", textos.agendaTitulo);
  bindText("agenda-texto", fillText(textos.agendaTexto));
  bindText("playlists-eyebrow", textos.playlistsEyebrow);
  bindText("playlists-titulo", textos.playlistsTitulo);
  bindText("playlists-texto", fillText(textos.playlistsTexto));

  bindText("artista-nome", artist.name);
  bindText("artista-nome-legal", artist.legalName);
  bindText("artista-frase", cliente.artista.frase);
  bindText("ano", String(new Date().getFullYear()));

  document.querySelectorAll('[data-bind="email"]').forEach((el) => {
    el.textContent = artist.email;
    el.setAttribute("href", `mailto:${artist.email}`);
    el.hidden = !artist.email;
  });

  const bio = document.querySelector('[data-bind="bio"]');
  if (bio) {
    bio.innerHTML = "";
    (cliente.artista.bio || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = fillText(paragraph);
      bio.appendChild(p);
    });
  }

  if (artist.playlists.length === 0) {
    document.querySelectorAll('#playlists, [href="#playlists"]').forEach((el) => {
      el.hidden = true;
    });
  }
})();
