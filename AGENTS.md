# Instruções para agentes de IA

Site modelo para artistas musicais em HTML, CSS e JavaScript puro (sem build, sem dependências).
Cada cliente é um clone deste repositório com seus próprios dados.

## Onde ficam os dados

- **Todo** dado do cliente fica em `js/cliente.js` (`window.__CLIENTE__`). A referência completa dos campos está em `docs/CLIENTE.md` — leia antes de editar.
- `js/cliente.exemplo.js` é o esqueleto em branco; mantenha-o sincronizado se a estrutura mudar.
- Arquivos do cliente: `assets/img/` (identidade), `assets/covers/` (capas), `assets/previews/` (MP3).
- O domínio também aparece em `robots.txt` e `sitemap.xml`.

## Ao cadastrar ou alterar dados

- Edite apenas `js/cliente.js` e `assets/`. Não coloque dados do cliente em `index.html`, `css/` ou nos outros JS.
- Datas em `AAAA-MM-DD`; caminhos relativos sem `/` inicial; `id` minúsculo, sem acento, único.
- `faixas[].genero` precisa ser um `id` existente em `generos`.
- Versões da mesma música compartilham o `titulo` exato e diferem em `versao`.
- Para YouTube, prefira `youtubeId` (gera YouTube e YouTube Music) a preencher os dois links.
- Use `{generos}` / `{Generos}` em textos que citam os gêneros, em vez de escrevê-los à mão.
- Não invente links, datas ou e-mails: deixe vazio (`""`) o que o cliente não informou — o site mostra “Em breve” / “A definir”.
- Depois de editar, rode `node --check js/cliente.js` para pegar erro de sintaxe.

## Arquitetura (ao alterar código)

Scripts clássicos carregados no fim do `<body>`, nesta ordem, compartilhando variáveis globais (não são módulos ES, para funcionar abrindo o arquivo direto):

1. `js/cliente.js` — dados
2. `js/icons.js` — `icon(nome)` com os SVGs
3. `js/site.js` — converte os dados para `tracks`, `artist`, `genreOrder` + helpers de data/busca/agenda; preenche `<head>`, schema JSON-LD e elementos `[data-bind]`
4. `js/main.js` — renderiza as listas e o comportamento (modal de plataformas, preview de áudio, busca, menu, scroll)

- Texto fixo novo no HTML: adicione `data-bind="..."` no elemento e o campo correspondente em `textos` (ou `artista`) + `bindText` em `site.js`, e documente em `docs/CLIENTE.md` e `cliente.exemplo.js`.
- Cores: use `var(--accent)` / `color-mix(in srgb, var(--accent) N%, transparent)`; nunca hex fixo do vermelho.
- Caminhos sempre relativos (o site roda no GitHub Pages em subpasta). Mantenha o `.nojekyll`.
