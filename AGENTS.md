# Instruções para agentes de IA

Site modelo para artistas musicais em HTML, CSS e JavaScript puro (sem build, sem dependências).
Cada cliente é um clone deste repositório com seus próprios dados.

## Onde ficam os dados

- **Todo** dado do cliente fica em `js/cliente.js` (`window.__CLIENTE__`). A referência completa dos campos está em `docs/CLIENTE.md` — leia antes de editar.
- `js/cliente.exemplo.js` é o esqueleto em branco; mantenha-o sincronizado se a estrutura mudar.
- Arquivos do cliente: `assets/img/` (identidade), `assets/covers/` (capas), `assets/previews/` (MP3).
- **Duplicados à mão** (as redes sociais não executam JS):
  - bloco `PREENCHER POR CLIENTE` no `<head>` do `index.html` — mapeamento campo a campo em `docs/CLIENTE.md#meta-tags-no-indexhtml`;
  - domínio em `robots.txt` e `sitemap.xml`.

## Novo cliente — roteiro

1. Preencher `js/cliente.js` com os dados recebidos (estrutura em `js/cliente.exemplo.js`).
2. Colocar imagens/áudios em `assets/` e apagar os arquivos da demo (Quinhas Fieti) que não forem usados.
3. Atualizar o bloco de meta tags do `index.html` com os mesmos valores do `cliente.js` (gêneros por extenso, `og:image` com URL absoluta).
4. Trocar o domínio em `robots.txt` e `sitemap.xml`.
5. `node --check js/cliente.js`, abrir o site e seguir o checklist de `docs/CLIENTE.md`.
6. Buscar "quinhas", "fieti" e "lamplabs-dev.github.io/site-modelo" no projeto: não deve sobrar nada além da documentação.

## Ao cadastrar ou alterar dados

- Dados do cliente ficam em `js/cliente.js`, `assets/` e nos três pontos duplicados acima. Não coloque dados em `css/` nem nos outros JS.
- Ao mudar `site.*`, `artista.nome`, `artista.nomeLegal` ou `imagens.compartilhamento`, atualize também o bloco de meta tags do `index.html`.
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
- `404.html` é autocontida (CSS inline, sem dados do cliente) — não depende de `css/` nem de `js/`.
- Acessibilidade: manter um único `<h1>` (nome do artista, oculto visualmente no hero), o link "Pular para o conteúdo" e `alt` em toda imagem.
- Cores: use `var(--accent)` / `color-mix(in srgb, var(--accent) N%, transparent)`; nunca hex fixo do vermelho.
- Caminhos sempre relativos (o site roda no GitHub Pages em subpasta). Mantenha o `.nojekyll`.
