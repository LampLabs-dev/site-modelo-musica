// Exemplo de preenchimento — copie para js/cliente.js e adapte.
//
// Regras gerais:
// - Caminhos de imagem/áudio são relativos à raiz do site (ex.: "assets/covers/minha-faixa.webp").
// - Em qualquer texto, "{generos}" vira "trap, pop e pagode" e "{Generos}" vira "Trap, Pop e Pagode"
//   (montado a partir da lista "generos" abaixo).
// - Datas no formato "AAAA-MM-DD". O "hoje" usa o fuso de site.fusoHorario.
window.__CLIENTE__ = {
  "artista": {
    "nome": "Nome do Artista",
    "nomeLegal": "Nome Completo da Pessoa",   // aparece no rodapé
    "email": "contato@email.com",
    "frase": "Nome do Artista — frase de efeito.", // destaque em vermelho na seção Sobre
    "bio": [
      "Primeiro parágrafo da bio.",
      "Segundo parágrafo. Aqui você encontra {generos}."
    ]
  },
  "site": {
    "dominio": "https://seudominio.com.br/",   // URL final, com "/" no fim
    "titulo": "Nome do Artista",
    "descricao": "Página oficial de Nome do Artista — {generos} e lançamentos.",
    "descricaoCompartilhamento": "Discografia e lançamentos de Nome do Artista.", // WhatsApp, X, etc.
    "corDestaque": "#e20600",                  // cor principal do site
    "fusoHorario": "America/Sao_Paulo"
  },
  "imagens": {
    "icone": "assets/img/icone.webp",          // redondo, no topo (96×96)
    "logo": "assets/img/logo.webp",            // redondo, no hero (448×448)
    "fundoHero": "assets/img/hero-bg.webp",    // fundo da primeira tela (até 1920px)
    "compartilhamento": "assets/img/og.jpg",   // prévia ao compartilhar o link (1200×630)
    "favicon": "assets/img/favicon.ico",
    "appleIcon": "assets/img/icon.png"         // 512×512
  },
  "textos": {
    "heroTitulo": "Últimos lançamentos",
    "discografiaEyebrow": "Discografia",
    "discografiaTitulo": "As faixas",
    "agendaEyebrow": "Calendário",
    "agendaTitulo": "Agenda",
    "agendaTexto": "Cada lançamento na ordem certa.",
    "playlistsEyebrow": "Spotify · YouTube",
    "playlistsTitulo": "Playlists",
    "playlistsTexto": "Escolha o clima ou ouça tudo de uma vez."
  },
  // Uma fileira por gênero na discografia, na ordem desta lista.
  "generos": [
    { "id": "pop", "label": "Pop" }
  ],
  // ids aceitos: youtube, instagram, tiktok, spotify. Sem "url" = ícone apagado ("em breve").
  "redes": [
    { "id": "instagram", "url": "https://www.instagram.com/usuario/" },
    { "id": "spotify", "url": "" }
  ],
  // Lista vazia ([]) esconde a seção Playlists.
  // "destaque": true = card grande no topo. Sem youtube e sem spotify = "Em breve".
  // Sem "capa" = fundo com o nome do gênero.
  "playlists": [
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
  ],
  // Mesmo "titulo" com "versao" diferente = versões da mesma música (abas no modal).
  // "youtubeId" preenche YouTube e YouTube Music automaticamente.
  // Plataformas aceitas: youtube, youtubeMusic, spotify, appleMusic, deezer, amazonMusic,
  // tidal, tiktok, instagram. As que faltarem aparecem como "Em breve".
  "faixas": [
    {
      "id": "nome-da-faixa",                   // único, sem espaços
      "titulo": "Nome da Faixa",
      "versao": "",                            // vazio = "Oficial"; ex.: "Versão Acústica"
      "genero": "pop",                         // um dos ids de "generos"
      "capa": "assets/covers/nome-da-faixa.webp",   // quadrada, 640×640
      "preview": "assets/previews/nome-da-faixa.mp3", // trecho curto
      "lancamento": "2027-01-15",              // vazio = "A definir"
      "cor": "#e20600",                        // cor da faixa nos cards e no modal
      "destaque": false,                       // desempate quando duas saem no mesmo dia
      "youtubeId": "",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/..."
      }
    }
  ]
};
