# Quinhas Fieti — site oficial

Site one-page do projeto musical **Quinhas Fieti**: discografia, agenda, playlists, busca e smart-links para as plataformas.

Stack: **HTML + CSS + JavaScript puro**. Sem build, sem `npm install`, sem dependências (só as fontes do Google Fonts).

---

## Rodar local

Abrir o `index.html` direto no navegador já funciona. Para testar como em produção, sirva a pasta:

```bash
npx serve .          # ou: python -m http.server 8000
```

Deploy: qualquer hospedagem estática (Vercel, Netlify, GitHub Pages…) apontando para a raiz do repositório.

---

## Estrutura

```text
index.html            Página inteira (textos fixos, metadados, overlays)
css/style.css         Todos os estilos
js/data.js            Catálogo, gêneros, playlists, redes e helpers (fonte da verdade)
js/icons.js           Ícones SVG
js/app.js             Renderização e comportamento (modal, preview, busca, agenda…)
assets/covers/        Capas (WebP 640px)
assets/previews/      Trechos MP3
assets/img/           Hero, logo, ícone do header, capa do Quinha's Sounds
llms.txt, index.md, catalog.md   Resumos para agentes/LLMs
```

Seções da página: Header (+ busca Ctrl+K) · Hero (últimos drops) · Discografia `#musicas` · Agenda `#agenda` · Playlists `#playlists` · Sobre `#sobre` · Footer · Modal de plataformas.

---

## Como alterar o catálogo

### Nova faixa

Em [`js/data.js`](js/data.js), no array `tracks`:

```js
{
  id: "slug-unico",
  title: "Título",
  version: "Versão Pagode", // opcional
  genre: "pagode",          // trap | pop | pagode
  cover: "assets/covers/arquivo.webp",
  releaseDate: "2026-12-20", // YYYY-MM-DD; omitir = a definir
  youtubeId: "...",
  preview: "assets/previews/arquivo.mp3",
  accentColor: "#e20600",
  platforms: {
    ...platforms("YOUTUBE_ID"), // ou emptyPlatforms()
    spotify: "https://...",
    // null = "Em breve" no modal
  },
}
```

Coloque a capa em `assets/covers/` (WebP quadrado, ~640px) e o MP3 em `assets/previews/`. Discografia, agenda, busca e hero passam a mostrar a faixa sozinhos.

### Nova versão da mesma música

Mesmo `title`, com `id` e `version` diferentes (ex.: `"Versão Pop"`). As versões aparecem juntas em abas no modal; a ordem vem de `versionRank` (oficial → versão de gênero → alternativas).

### Novo gênero

1. Em `genreOrder` (`js/data.js`): `{ id: "funk", label: "Funk" }`.
2. Em `artist.playlists`: entrada com `genreId`, links (ou `null` = Em breve) e `cover`.
3. Faixas novas com `genre: "funk"`.
4. Atualizar os textos fixos que citam "trap, pop e pagode" no `index.html` (meta description e bio).

### Agenda

- Status: `available` · `next` (próximo drop datado) · `soon` · `tba` — via `getAgendaStatuses`.
- “Hoje” usa o fuso **America/Sao_Paulo**.
- Mobile: 4 linhas + Ver mais / Ver menos.

---

## Checklist de lançamento

1. Faixa + capa WebP + preview MP3 em `js/data.js` / `assets/`.
2. Links de plataforma (ou `null`).
3. `releaseDate` correta (fuso SP).
4. Conferir discografia, agenda (Próxima), busca e modal.
5. Atualizar `catalog.md` se quiser manter o resumo para LLMs em dia.
