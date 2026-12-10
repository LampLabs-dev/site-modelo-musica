# Referência de dados — `js/cliente.js`

Todo o conteúdo do site vem de um único objeto, `window.__CLIENTE__`, definido em `js/cliente.js`.
Este documento descreve cada campo, o que ele controla na página e o que acontece quando fica vazio.

> `js/cliente.exemplo.js` é um esqueleto comentado com a mesma estrutura — use como ponto de partida para um cliente novo.

## Sumário

- [Convenções](#convenções)
- [`artista`](#artista)
- [`site`](#site)
- [`imagens`](#imagens)
- [`textos`](#textos)
- [`generos`](#generos)
- [`redes`](#redes)
- [`playlists`](#playlists)
- [`faixas`](#faixas)
- [Fora do `cliente.js`](#fora-do-clientejs)
- [Receitas](#receitas)
- [Checklist de entrega](#checklist-de-entrega)
- [Problemas comuns](#problemas-comuns)

---

## Convenções

| Regra | Detalhe |
|-------|---------|
| Formato | O arquivo é **JavaScript**, não JSON: aceita comentários `//` e vírgula no último item, mas qualquer erro de sintaxe derruba o site inteiro (aparece um aviso vermelho no canto da tela). |
| Caminhos | Relativos à raiz do site, **sem** `/` no início: `assets/covers/faixa.webp`. Isso mantém o site funcionando no GitHub Pages em subpasta. |
| Datas | `AAAA-MM-DD` (ex.: `2027-01-15`). |
| Links | URLs completas, com `https://`. |
| Cores | Hexadecimal: `#e20600`. |
| IDs | Minúsculos, sem espaço nem acento, únicos: `minha-faixa-acustica`. |
| Tokens de texto | `{generos}` → “trap, pop e pagode” · `{Generos}` → “Trap, Pop e Pagode”. Gerados a partir de [`generos`](#generos). |

Os tokens funcionam em: `artista.bio`, `site.descricao`, `site.descricaoCompartilhamento`, `textos.agendaTexto`, `textos.playlistsTexto` e `playlists[].descricao`.

---

## `artista`

| Campo | Tipo | Obrigatório | Onde aparece |
|-------|------|:-----------:|--------------|
| `nome` | texto | sim | Título principal da página (`<h1>`, oculto visualmente), seção Sobre, rodapé, `alt` das imagens, SEO |
| `nomeLegal` | texto | não | Seção Sobre e meta `author`. Vazio = usa `nome` |
| `email` | texto | não | Links de contato (Sobre e rodapé). Vazio = links somem |
| `frase` | texto | não | Frase em destaque (cor principal) na seção Sobre |
| `bio` | lista de textos | não | Um parágrafo por item, na seção Sobre |

---

## `site`

| Campo | Tipo | Obrigatório | Uso |
|-------|------|:-----------:|-----|
| `dominio` | URL | sim* | Canonical, `og:url`, schema e URL absoluta da imagem de compartilhamento. Com `/` no fim |
| `titulo` | texto | não | Título da aba e de compartilhamento. Vazio = `artista.nome` |
| `descricao` | texto | sim | Meta description (Google). Ideal: 120–160 caracteres |
| `descricaoCompartilhamento` | texto | não | Texto da prévia no WhatsApp/X/Facebook. Vazio = usa `descricao` |
| `corDestaque` | cor | sim | Cor principal do site inteiro (botões, destaques, brilhos) |
| `fusoHorario` | texto | não | Define o “hoje” da agenda. Padrão `America/Sao_Paulo` |

\* Sem domínio o site funciona, mas canonical e schema ficam incompletos.

> Os campos de `site` (e `imagens.compartilhamento`) também precisam ser copiados para o `<head>` do `index.html` — ver [Meta tags no `index.html`](#meta-tags-no-indexhtml).

---

## `imagens`

| Campo | Formato recomendado | Onde aparece |
|-------|---------------------|--------------|
| `icone` | WebP, 96×96, redondo | Topo, ao lado do menu |
| `logo` | WebP, 448×448, redondo | Centro da primeira tela |
| `fundoHero` | WebP, até 1920px de largura | Fundo da primeira tela |
| `compartilhamento` | JPG, 1200×630 | Prévia ao compartilhar o link |
| `favicon` | ICO | Aba do navegador |
| `appleIcon` | PNG, 512×512 | Atalho no celular |

Campos vazios mantêm a imagem padrão do `index.html`.

---

## `textos`

Títulos das seções. Todos são texto simples.

| Campo | Seção | Padrão da demo |
|-------|-------|----------------|
| `heroTitulo` | Primeira tela | Últimos lançamentos |
| `discografiaEyebrow` / `discografiaTitulo` | Discografia | Discografia / As faixas |
| `agendaEyebrow` / `agendaTitulo` / `agendaTexto` | Agenda | Calendário / Agenda / … |
| `playlistsEyebrow` / `playlistsTitulo` / `playlistsTexto` | Playlists | Spotify · YouTube / Playlists / … |

“Eyebrow” é o texto pequeno em caixa-alta acima do título.

---

## `generos`

```js
"generos": [
  { "id": "trap", "label": "Trap" },
  { "id": "pop",  "label": "Pop" }
]
```

- Cada gênero vira **uma fileira** na discografia e **um filtro** na agenda, na ordem da lista.
- `id` é usado em `faixas[].genero`; `label` é o que aparece na tela.
- Um gênero sem faixas aparece com a fileira “Em breve” — útil para anunciar um estilo novo; remova-o da lista se não quiser exibir.

---

## `redes`

```js
"redes": [
  { "id": "instagram", "url": "https://www.instagram.com/usuario/" },
  { "id": "spotify",   "url": "" }
]
```

- `id` aceitos: `youtube`, `instagram`, `tiktok`, `spotify`. Outros são ignorados.
- A ordem da lista é a ordem dos ícones (topo, menu mobile e rodapé).
- `url` vazia = ícone apagado, com dica “em breve”.
- As URLs também entram no schema (`sameAs`), o que ajuda o Google a ligar os perfis ao artista.

---

## `playlists`

```js
{
  "id": "todas",
  "nome": "Todas as músicas",
  "genero": "Todas",
  "descricao": "{Generos} — o catálogo inteiro num só lugar.",
  "youtube": "https://www.youtube.com/playlist?list=...",
  "spotify": "https://open.spotify.com/playlist/...",
  "capa": "assets/img/playlist.webp",
  "destaque": true
}
```

| Campo | Detalhe |
|-------|---------|
| `id` | Único |
| `nome` | Título da playlist |
| `genero` | Texto livre exibido como etiqueta (não precisa bater com `generos`) |
| `descricao` | Só aparece na playlist em destaque |
| `youtube` / `spotify` | Links. Sem nenhum dos dois = card “Em breve”, sem clique |
| `capa` | Opcional. Sem capa = fundo com o nome do gênero |
| `destaque` | `true` em **uma** playlist = card grande no topo. Só aparece se tiver link |

Comportamento da seção:

- `"playlists": []` esconde a seção e o item “Playlists” do menu.
- Sem playlists além da destacada, a fileira “Por gênero” some.

---

## `faixas`

```js
{
  "id": "fica-pop",
  "titulo": "Fica",
  "versao": "Versão Pop",
  "genero": "pop",
  "capa": "assets/covers/fica-pop.webp",
  "preview": "assets/previews/fica-pop.mp3",
  "lancamento": "2026-12-10",
  "cor": "#d6337a",
  "destaque": false,
  "youtubeId": "dQw4w9WgXcQ",
  "plataformas": {
    "spotify": "https://open.spotify.com/track/...",
    "appleMusic": "https://music.apple.com/...",
    "deezer": "",
    "amazonMusic": "",
    "tidal": "",
    "tiktok": "",
    "instagram": ""
  }
}
```

| Campo | Obrigatório | Detalhe |
|-------|:-----------:|---------|
| `id` | sim | Único em todo o catálogo |
| `titulo` | sim | Nome da música |
| `versao` | não | Vazio = “Oficial”. Ex.: “Versão Pop”, “Versão Acústica” |
| `genero` | sim | Um dos `id` de [`generos`](#generos) |
| `capa` | sim | Quadrada, 640×640, WebP |
| `preview` | não | MP3 curto (~30 s), toca ao passar o mouse e no modal. Vazio = sem botão de preview |
| `lancamento` | não | `AAAA-MM-DD`. Vazio = “A definir” na agenda |
| `cor` | não | Cor da faixa nos cards e no modal. Vazio = `site.corDestaque` |
| `destaque` | não | Desempate quando duas faixas saem no mesmo dia (a destacada aparece primeiro) |
| `youtubeId` | não | O código depois de `watch?v=`. Preenche YouTube **e** YouTube Music |
| `plataformas` | não | Links por plataforma. As ausentes ou vazias aparecem como “Em breve” |

**Plataformas aceitas:** `youtube`, `youtubeMusic`, `spotify`, `appleMusic`, `deezer`, `amazonMusic`, `tidal`, `tiktok`, `instagram`. Um link em `plataformas.youtube` substitui o gerado por `youtubeId`.

### Versões da mesma música

Faixas com o **mesmo `titulo`** e `versao` diferente são tratadas como versões: aparecem juntas, em abas, no modal. Ordem das abas:

1. Oficial (`versao` vazia)
2. “Versão X” (ex.: Versão Pop)
3. “Versão X Alternativa”
4. “Versão Alternativa”
5. Qualquer outro nome

### Datas e status

O status é calculado automaticamente comparando `lancamento` com o dia de hoje no `site.fusoHorario`:

| Situação | Status na agenda |
|----------|------------------|
| Data hoje ou no passado | Disponível |
| Primeira data futura | Próxima |
| Demais datas futuras | Em breve |
| Sem data | A definir |

A primeira tela mostra os **2 lançamentos mais recentes** já disponíveis — o mais novo com a etiqueta “Novo”. Se nada foi lançado ainda, o bloco some.

---

## Fora do `cliente.js`

Três lugares repetem dados do cliente e são editados à mão. Todos os outros arquivos ficam intactos.

### Meta tags no `index.html`

WhatsApp, Instagram, Facebook, X e LinkedIn **não executam JavaScript**: a prévia de um link compartilhado (título, texto e imagem) vem do HTML puro. Por isso o bloco entre `PREENCHER POR CLIENTE` e `FIM DO BLOCO POR CLIENTE`, no `<head>` do `index.html`, precisa ter os mesmos valores do `cliente.js`.

| Tag no `index.html` | Valor (de `js/cliente.js`) |
|---------------------|----------------------------|
| `<title>`, `og:title`, `twitter:title` | `site.titulo` |
| `description` | `site.descricao` |
| `og:description`, `twitter:description` | `site.descricaoCompartilhamento` |
| `author` | `artista.nomeLegal` |
| `canonical`, `og:url` | `site.dominio` |
| `og:site_name`, `og:image:alt`, `twitter:image:alt` | `artista.nome` |
| `og:image`, `twitter:image` | `site.dominio` + `imagens.compartilhamento` (URL absoluta, ex.: `https://dominio.com.br/assets/img/og.jpg`) |

Regras:

- Escreva os gêneros por extenso — `{generos}` só é substituído pelo JavaScript.
- Aspas duplas dentro do texto viram `&quot;`.
- Se a imagem de compartilhamento não for 1200×630, ajuste `og:image:width` e `og:image:height`.

Depois de abrir, o `site.js` reaplica esses valores a partir do `cliente.js`; se os dois divergirem, o navegador mostra o do `cliente.js` e as redes sociais mostram o do `index.html`.

### `robots.txt` e `sitemap.xml`

Trocar o domínio da demo (`https://lamplabs-dev.github.io/site-modelo-musica/`) por `site.dominio` nos dois arquivos.

---

## Receitas

### Preparar imagens e áudios

Nunca suba o arquivo original (foto da câmera, capa em 3000 px, música inteira): redimensione e comprima antes.

| Arquivo | Onde | Tamanho | Peso máximo |
|---------|------|---------|-------------|
| Capa da faixa | `assets/covers/*.webp` | 640×640 | 100 KB |
| Fundo do hero | `assets/img/hero-bg.webp` | Até 1920 px de largura | 250 KB |
| Logo / ícone redondo | `assets/img/logo.webp` / `icone_redondo.webp` | 448×448 / 96×96 | 50 KB / 10 KB |
| Compartilhamento | `assets/img/og.jpg` | 1200×630 | 200 KB |
| Favicon | `assets/img/favicon.ico` | 16, 32 e 48 px | 20 KB |
| Ícone | `assets/img/icon.png` | 512×512 | 100 KB |
| Preview | `assets/previews/*.mp3` | ~30 s, 128 kbps | 500 KB |

**Sem instalar nada:** abra a imagem no [Squoosh](https://squoosh.app), ajuste o tamanho em *Resize*, escolha *WebP* com qualidade ~80 e baixe.

**Com Python** (`pip install pillow`), na raiz do projeto:

```bash
# Capa: recorta quadrada e salva em WebP
python -c "from PIL import Image, ImageOps as O; im=Image.open('capa-original.jpg').convert('RGB'); O.fit(im,(640,640),Image.LANCZOS).save('assets/covers/minha-faixa.webp',quality=80,method=6)"
```

**Preview com ffmpeg** (30 s a partir de 1 min, 128 kbps):

```bash
ffmpeg -ss 60 -t 30 -i musica.wav -b:a 128k assets/previews/minha-faixa.mp3
```

### Adicionar uma faixa

1. Salve a capa em `assets/covers/<id>.webp` e o preview em `assets/previews/<id>.mp3`.
2. Copie um bloco de `faixas`, troque `id`, `titulo`, `genero`, `capa`, `preview`, `lancamento` e os links.
3. A posição na lista não importa — a ordenação é por data.

### Agendar um lançamento futuro

Cadastre a faixa com `lancamento` futuro e links vazios. Ela aparece como “Próxima” ou “Em breve” na agenda e, no dia, vira “Disponível” sozinha. Depois do lançamento, preencha os links.

### Adicionar uma versão de uma música existente

Crie uma faixa nova com **o mesmo `titulo`**, `versao` diferente e `id` próprio.

### Adicionar ou remover um gênero

Edite `generos`. Os textos com `{generos}` se atualizam sozinhos. Confira se nenhuma faixa ficou com `genero` apontando para um id removido.

### Trocar a cor do site

Altere `site.corDestaque`. Todo o vermelho do layout é derivado dessa cor.

---

## Checklist de entrega

- [ ] `artista`, `site` e `textos` preenchidos; nenhum texto da demo (Quinhas Fieti) sobrando
- [ ] `site.dominio` com a URL final
- [ ] Imagens trocadas em `assets/img/`, capas em `assets/covers/`, previews em `assets/previews/`
- [ ] Arquivos da demo que não são usados apagados de `assets/`
- [ ] Imagens e áudios dentro dos tamanhos e pesos de [Preparar imagens e áudios](#preparar-imagens-e-áudios)
- [ ] Bloco de meta tags do `index.html` igual ao `cliente.js` (título, descrições, domínio, imagem com URL absoluta)
- [ ] Domínio atualizado em `robots.txt` e `sitemap.xml`
- [ ] Site aberto localmente sem aviso vermelho e sem imagem quebrada
- [ ] Modal de uma faixa aberto e links conferidos
- [ ] Prévia de compartilhamento testada após publicar (ex.: colando o link no WhatsApp)

---

## Problemas comuns

| Sintoma | Causa provável |
|---------|----------------|
| Aviso vermelho “Não foi possível carregar os dados do artista” | Erro de sintaxe em `js/cliente.js` (vírgula ou aspas faltando). Abra o console do navegador (F12) para ver a linha |
| Página carrega mas fica vazia | Mesmo caso acima, ou `generos` vazio |
| Faixa não aparece na discografia | `genero` não bate com nenhum `id` de `generos` |
| Imagem quebrada | Caminho errado ou com `/` no início; nome do arquivo com maiúscula diferente (o servidor diferencia) |
| Prévia do WhatsApp sem imagem ou com dados da demo | Bloco de meta tags do `index.html` não atualizado, `og:image` sem URL absoluta, ou cache do WhatsApp (teste com `?v=2` no fim do link) |
| Lançamento ainda aparece como “Em breve” no dia | Confira `lancamento` e `site.fusoHorario` |
