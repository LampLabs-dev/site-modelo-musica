# Site modelo — música

Modelo de site one-page para artistas: discografia por gênero, agenda de lançamentos, playlists, busca (Ctrl+K) e modal com links para todas as plataformas + preview em áudio.

**HTML + CSS + JavaScript puro** — sem build, sem `npm install`, sem dependências (só Google Fonts).
Os dados de demonstração são do artista **Quinhas Fieti**.

Demo publicada: <https://lamplabs-dev.github.io/site-modelo-musica/>

## Documentação

| Documento | Para quê |
|-----------|----------|
| [`docs/CLIENTE.md`](docs/CLIENTE.md) | Referência de todos os campos de `js/cliente.js`, regras do catálogo, receitas, checklist de entrega e problemas comuns |
| [`js/cliente.exemplo.js`](js/cliente.exemplo.js) | Esqueleto comentado para começar um cliente do zero |
| [`AGENTS.md`](AGENTS.md) | Instruções para assistentes de IA que forem editar o projeto |

## Novo cliente — passo a passo

1. Clone este repositório com o nome do cliente.
2. Preencha **`js/cliente.js`** — é o único arquivo de dados ([referência](docs/CLIENTE.md)).
3. Troque imagens e áudios em `assets/` e apague os da demo.
4. Copie título, descrições, domínio e imagem para o bloco **PREENCHER POR CLIENTE** no `<head>` do `index.html` ([por quê](docs/CLIENTE.md#meta-tags-no-indexhtml)).
5. Troque o domínio em `robots.txt` e `sitemap.xml`.
6. Publique (GitHub Pages, Vercel, Netlify…) e siga o [checklist de entrega](docs/CLIENTE.md#checklist-de-entrega).

Fora isso, `index.html`, `css/` e os demais JS não precisam ser tocados.

## Estrutura

```text
index.html               Estrutura da página (dados do cliente só no bloco de meta tags)
404.html                 Página de erro (genérica, não precisa editar)
css/style.css            Estilos (a cor principal vem de site.corDestaque)
js/cliente.js            Dados do cliente  ← editar aqui
js/cliente.exemplo.js    Esqueleto comentado de cliente.js
js/site.js               Lê cliente.js, monta o catálogo e preenche head, SEO e textos
js/main.js               Renderização e comportamento (modal, preview, busca, agenda…)
js/icons.js              Ícones SVG
assets/img/              Identidade visual (logo, ícone, fundo, compartilhamento, favicon)
assets/covers/           Capas das faixas
assets/previews/         Trechos em MP3
docs/                    Documentação
```

## Rodar local

Abrir o `index.html` direto no navegador já funciona. Para testar como em produção:

```bash
npx serve .          # ou: python -m http.server 8000
```

## Publicação

- **GitHub Pages:** Settings → Pages → branch `main`, pasta `/ (root)`. O `.nojekyll` na raiz é necessário — não apague.
- **Vercel / Netlify:** importar o repositório como site estático, sem comando de build.
