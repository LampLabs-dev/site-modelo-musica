# Site modelo — música

Modelo de site one-page para artistas: discografia por gênero, agenda de lançamentos, playlists, busca (Ctrl+K) e modal com links para todas as plataformas + preview em áudio.

Stack: **HTML + CSS + JavaScript puro**. Sem build, sem `npm install`, sem dependências (só Google Fonts).
Os dados de demonstração são do artista **Quinhas Fieti**.

---

## Novo cliente — passo a passo

1. Clone este repositório com o nome do cliente.
2. Edite **`js/cliente.js`** — é o único arquivo de dados. Todos os campos estão explicados em `js/cliente.exemplo.js` (que é um esqueleto em branco para começar do zero).
3. Troque as imagens e áudios em `assets/` (veja tamanhos abaixo) e apague os que não forem usados.
4. Troque o domínio em `robots.txt` e `sitemap.xml`.
5. Suba (GitHub Pages, Vercel, Netlify…).

O `index.html`, o CSS e os outros JS não precisam ser tocados.

### O que dá para configurar em `js/cliente.js`

| Bloco | Conteúdo |
|-------|----------|
| `artista` | Nome, nome legal (rodapé), e-mail, frase de destaque, bio |
| `site` | Domínio, título, descrições (SEO e compartilhamento), cor principal, fuso horário |
| `imagens` | Ícone do topo, logo, fundo do hero, imagem de compartilhamento, favicon |
| `textos` | Títulos e textos das seções |
| `generos` | Gêneros — viram as fileiras da discografia e os filtros da agenda |
| `redes` | YouTube, Instagram, TikTok, Spotify |
| `playlists` | Playlist em destaque + playlists por gênero (lista vazia esconde a seção) |
| `faixas` | Catálogo: capa, preview, data, cor e links de cada faixa |

Em qualquer texto, `{generos}` vira “trap, pop e pagode” e `{Generos}` vira “Trap, Pop e Pagode”.

### Imagens e áudios

| Arquivo | Tamanho recomendado |
|---------|---------------------|
| Capas das faixas (`assets/covers/`) | Quadradas, 640×640, WebP |
| Previews (`assets/previews/`) | MP3 curto (~30 s) |
| Ícone do topo | 96×96, redondo |
| Logo do hero | 448×448, redondo |
| Fundo do hero | Até 1920px, WebP |
| Imagem de compartilhamento | 1200×630, JPG |
| `icon.png` | 512×512 |

---

## Estrutura

```text
index.html               Estrutura da página (sem dados do cliente)
css/style.css            Estilos (a cor principal vem de site.corDestaque)
js/cliente.js            Dados do cliente  ← editar aqui
js/cliente.exemplo.js    Esqueleto comentado de cliente.js
js/site.js               Lê cliente.js, monta o catálogo e preenche head/textos
js/main.js               Renderização das listas e comportamento (modal, preview, busca, agenda…)
js/icons.js              Ícones SVG
assets/                  Capas, previews e imagens
```

---

## Rodar local

Abrir o `index.html` direto no navegador já funciona. Para testar como em produção:

```bash
npx serve .          # ou: python -m http.server 8000
```

O `.nojekyll` na raiz é necessário para o GitHub Pages servir os arquivos sem processar.

---

## Regras do catálogo

- **Versões:** faixas com o mesmo `titulo` e `versao` diferente aparecem juntas, em abas, no modal. Ordem: Oficial → “Versão X” → “Versão X Alternativa” → “Versão Alternativa”.
- **Agenda:** lançadas = Disponível; o primeiro lançamento futuro = Próxima; os seguintes = Em breve; sem data = A definir. O “hoje” usa `site.fusoHorario`.
- **Hero:** mostra os 2 últimos lançamentos (some se nada foi lançado ainda).
- **Plataformas:** `youtubeId` preenche YouTube e YouTube Music; as que faltarem aparecem como “Em breve”.
