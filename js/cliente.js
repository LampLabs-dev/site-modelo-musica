// Dados do artista — edite este arquivo para cada cliente.
// Campos e regras explicados em js/cliente.exemplo.js.
// Em textos, "{generos}" vira a lista de gêneros ("trap, pop e pagode").
window.__CLIENTE__ = {
  "artista": {
    "nome": "Quinhas Fieti",
    "nomeLegal": "Lucas Panfieti",
    "email": "quinhasfieti@gmail.com",
    "frase": "Quinhas Fieti — música que gruda.",
    "bio": [
      "Um projeto musical independente, criado para transformar sentimentos, histórias e ideias em música.",
      "Letras originais escritas por Quinhas Fieti, com produção e ferramentas de inteligência artificial como parte do processo criativo.",
      "Aqui você encontra {generos} e diferentes sonoridades, sempre buscando criar músicas marcantes, refrões que grudam e uma identidade própria.",
      "Os lançamentos saem nas principais plataformas de streaming. Os links ficam aqui, faixa por faixa."
    ]
  },
  "site": {
    "dominio": "https://lamplabs-dev.github.io/site-modelo-musica/",
    "titulo": "Quinhas Fieti",
    "descricao": "Página oficial de Quinhas Fieti — {generos} e lançamentos com links para ouvir nas plataformas.",
    "descricaoCompartilhamento": "Discografia e lançamentos de Quinhas Fieti em {generos}, com links para ouvir nas plataformas.",
    "corDestaque": "#e20600",
    "fusoHorario": "America/Sao_Paulo"
  },
  "imagens": {
    "icone": "assets/img/icone_redondo.webp",
    "logo": "assets/img/logo.webp",
    "fundoHero": "assets/img/hero-bg.webp",
    "compartilhamento": "assets/img/og.jpg",
    "favicon": "assets/img/favicon.ico",
    "appleIcon": "assets/img/icon.png"
  },
  "textos": {
    "heroTitulo": "Últimos lançamentos",
    "discografiaEyebrow": "Discografia",
    "discografiaTitulo": "As faixas",
    "agendaEyebrow": "Calendário",
    "agendaTitulo": "Agenda",
    "agendaTexto": "Cada drop na ordem certa — capa, versão e data num olhar.",
    "playlistsEyebrow": "Spotify · YouTube",
    "playlistsTitulo": "Playlists",
    "playlistsTexto": "Além do drop: escolhe o clima ou ouve tudo de uma vez."
  },
  "generos": [
    { "id": "trap", "label": "Trap" },
    { "id": "pop", "label": "Pop" },
    { "id": "pagode", "label": "Pagode" }
  ],
  "redes": [
    { "id": "youtube", "url": "https://www.youtube.com/@QuinhasFieti" },
    { "id": "instagram", "url": "https://www.instagram.com/quinhasfieti/" },
    { "id": "tiktok", "url": "https://www.tiktok.com/@quinhas.fieti" },
    { "id": "spotify", "url": "https://open.spotify.com/artist/1bKQ2NCpp2g5VRAhWeEvVi" }
  ],
  "playlists": [
    {
      "id": "sounds",
      "nome": "Quinha's Sounds",
      "genero": "Todas",
      "descricao": "{Generos} — o catálogo inteiro num só lugar.",
      "youtube": "https://www.youtube.com/playlist?list=PLPBQzCTSvArw",
      "spotify": "https://open.spotify.com/playlist/3tzmaicY4fM8QUbZNbZtOJ",
      "capa": "assets/img/playlist-destaque.webp",
      "destaque": true
    },
    {
      "id": "trap",
      "nome": "Quinha's Trap",
      "genero": "Trap",
      "youtube": "https://www.youtube.com/playlist?list=PLBhfugoWT_4c",
      "spotify": "https://open.spotify.com/playlist/3w11Rv8cwH77WEFuzTTIOe",
      "capa": "assets/covers/quinhas-trap-capa-v2.webp"
    },
    {
      "id": "pop",
      "nome": "Quinha's Pop",
      "genero": "Pop",
      "youtube": "https://www.youtube.com/playlist?list=PLJp7stsEMO8A",
      "spotify": "https://open.spotify.com/playlist/0fvSzpo5w7q0W1w9BTelTt",
      "capa": "assets/covers/quinhas-pop-capa-v2.webp"
    },
    {
      "id": "pagode",
      "nome": "Quinha's Pagode",
      "genero": "Pagode",
      "youtube": "https://www.youtube.com/playlist?list=PLfBPAu1uZUI0",
      "spotify": "https://open.spotify.com/playlist/5ImH9ubEM7i7Dtnmf8kuE4",
      "capa": "assets/covers/quinhas-pagode-capa-v2.webp"
    }
  ],
  "faixas": [
    {
      "id": "depois-da-meia-noite",
      "titulo": "Depois da Meia-Noite",
      "versao": "Versão Alternativa",
      "genero": "trap",
      "capa": "assets/covers/depois-da-meia-noite.webp",
      "preview": "assets/previews/depois-da-meia-noite.mp3",
      "lancamento": "2026-09-10",
      "cor": "#e10600",
      "destaque": true,
      "youtubeId": "7YV6_TIeEtI",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/61rX0ngNmlWfTnRqzi6CwC",
        "appleMusic": "https://music.apple.com/br/album/depois-da-meia-noite/6804056774?i=6804056777",
        "deezer": "https://www.deezer.com/track/4238673912",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HG3GG8P9",
        "tidal": "https://tidal.com/track/554539022",
        "tiktok": "https://www.tiktok.com/music/Depois-da-Meia-Noite-7676612461164840977",
        "instagram": "https://www.instagram.com/reels/audio/1623949082669772"
      }
    },
    {
      "id": "fica",
      "titulo": "Fica",
      "versao": "Versão Pop Alternativa",
      "genero": "pop",
      "capa": "assets/covers/fica.webp",
      "preview": "assets/previews/fica.mp3",
      "lancamento": "2026-09-24",
      "cor": "#e91e8c",
      "youtubeId": "60iEM8L4Q58",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/3hKgOA50LoJeRoPKTwTGUi",
        "appleMusic": "https://music.apple.com/br/album/fica/6804056233?i=6804056235",
        "deezer": "https://www.deezer.com/track/4238673462",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HG39F3R3",
        "tidal": "https://tidal.com/track/554538950",
        "tiktok": "https://www.tiktok.com/music/Fica-7676627402328557585",
        "instagram": "https://www.instagram.com/reels/audio/1729016225048926"
      }
    },
    {
      "id": "linha-invisivel",
      "titulo": "Linha Invisível",
      "genero": "trap",
      "capa": "assets/covers/linha-invisivel.webp",
      "preview": "assets/previews/linha-invisivel.mp3",
      "lancamento": "2026-10-01",
      "cor": "#c026d3",
      "youtubeId": "Mrc5j2mnovo",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/6HdXwIFU0UXIwVS7nkUvXk",
        "appleMusic": "https://music.apple.com/br/album/linha-invisível-single/6811682644?i=6811682645",
        "deezer": "https://www.deezer.com/track/4284074142",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HJP7GW4J",
        "tidal": "https://tidal.com/track/560924325",
        "tiktok": "https://www.tiktok.com/music/Linha-Invisível-7685131426731886609",
        "instagram": "https://www.instagram.com/reels/audio/2541941496308882"
      }
    },
    {
      "id": "meu-ourinho-branco",
      "titulo": "Meu Ourinho Branco",
      "versao": "Versão Pop Alternativa",
      "genero": "pop",
      "capa": "assets/covers/meu-ourinho-branco.webp",
      "preview": "assets/previews/meu-ourinho-branco.mp3",
      "lancamento": "2026-10-08",
      "cor": "#d4a017",
      "youtubeId": "SghuW7_NeyU",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/0SBnpPLn1beZx1BytByzNH",
        "appleMusic": "https://music.apple.com/br/album/meu-ourinho-branco/6806435436?i=6806435437",
        "deezer": "https://www.deezer.com/track/4252827711",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HHR2HJPP",
        "tidal": "https://tidal.com/track/556600666",
        "tiktok": "https://www.tiktok.com/music/Meu-Ourinho-Branco-7679246364145584145",
        "instagram": "https://www.instagram.com/reels/audio/1694447628326112"
      }
    },
    {
      "id": "fica-pop-version",
      "titulo": "Fica",
      "versao": "Versão Pop",
      "genero": "pop",
      "capa": "assets/covers/fica-pop-version-v2.webp",
      "preview": "assets/previews/fica-pop-version.mp3",
      "lancamento": "2026-12-10",
      "cor": "#e91e8c",
      "youtubeId": "JqWirU3-BvE",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/7wP5TgHYogXB8y1hb13EvA",
        "appleMusic": "https://music.apple.com/br/song/fica/6832797666",
        "deezer": "https://www.deezer.com/track/4403861941",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HR4BKR7W",
        "tidal": "https://tidal.com/track/577498564",
        "tiktok": "https://www.tiktok.com/music/Fica-7706357234402232321",
        "instagram": "https://www.instagram.com/reels/audio/30256359153964164"
      }
    },
    {
      "id": "meu-ourinho-branco-pop-version",
      "titulo": "Meu Ourinho Branco",
      "versao": "Versão Pop",
      "genero": "pop",
      "capa": "assets/covers/meu-ourinho-branco-pop-version-v2.webp",
      "preview": "assets/previews/meu-ourinho-branco-pop-version.mp3",
      "lancamento": "2026-12-03",
      "cor": "#d4a017",
      "youtubeId": "qbMf0R49iog",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/0gv3qPxrgBoo4whyRQvIwk",
        "appleMusic": "https://music.apple.com/br/album/meu-ourinho-branco/6832797697?i=6832797698",
        "deezer": "https://www.deezer.com/track/4403862351",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HR4KVRWY",
        "tidal": "https://tidal.com/track/577498605",
        "tiktok": "https://www.tiktok.com/music/Meu-Ourinho-Branco-7706353376024709121",
        "instagram": "https://www.instagram.com/reels/audio/1700072555034083"
      }
    },
    {
      "id": "nao-sai-da-minha-cabeca",
      "titulo": "Não Sai da Minha Cabeça",
      "genero": "trap",
      "capa": "assets/covers/nao-sai-da-minha-cabeca.webp",
      "preview": "assets/previews/nao-sai-da-minha-cabeca.mp3",
      "lancamento": "2026-10-15",
      "cor": "#2563eb",
      "youtubeId": "3f0PmZV1Rwo",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/0ruAg6j3mpg06vem9u79wZ",
        "appleMusic": "https://music.apple.com/br/album/não-sai-da-minha-cabeça/6811681580?i=6811681581",
        "deezer": "https://www.deezer.com/track/4284074022",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HJP5V8GC",
        "tidal": "https://tidal.com/track/560924310",
        "tiktok": "https://www.tiktok.com/music/Não-Sai-da-Minha-Cabeça-7685108627459409936",
        "instagram": "https://www.instagram.com/reels/audio/1526466322833416"
      }
    },
    {
      "id": "fica-quinhas-version",
      "titulo": "Fica",
      "genero": "trap",
      "capa": "assets/covers/fica-quinhas-version.webp",
      "preview": "assets/previews/fica-quinhas-version.mp3",
      "lancamento": "2026-10-22",
      "cor": "#e91e8c",
      "youtubeId": "CQ5mNTQQRZ0",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/1h1zHxJV1hWERH47FYXoqJ",
        "appleMusic": "https://music.apple.com/br/album/fica/6813154624?i=6813154625",
        "deezer": "https://www.deezer.com/track/4292117352",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HK6BJPMW",
        "tidal": "https://tidal.com/track/561944227",
        "tiktok": "https://www.tiktok.com/music/Fica-7686549530880067601",
        "instagram": "https://www.instagram.com/reels/audio/1449723156997747"
      }
    },
    {
      "id": "meu-ourinho-branco-quinhas-version",
      "titulo": "Meu Ourinho Branco",
      "genero": "trap",
      "capa": "assets/covers/meu-ourinho-branco-quinhas-version.webp",
      "preview": "assets/previews/meu-ourinho-branco-quinhas-version.mp3",
      "lancamento": "2026-10-08",
      "cor": "#d4a017",
      "youtubeId": "Remvx0xmARI",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/2kYgFRG9G5Qhxh9TdxcR2k",
        "appleMusic": "https://music.apple.com/br/album/meu-ourinho-branco/6812445133?i=6812445136",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HJX2X274",
        "tidal": "https://tidal.com/track/561430489",
        "tiktok": "https://www.tiktok.com/music/Meu-Ourinho-Branco-7685773087485528080",
        "instagram": "https://www.instagram.com/reels/audio/934829662521939"
      }
    },
    {
      "id": "depois-da-meia-noite-quinhas-version",
      "titulo": "Depois da Meia-Noite",
      "genero": "trap",
      "capa": "assets/covers/depois-da-meia-noite-quinhas-version.webp",
      "preview": "assets/previews/depois-da-meia-noite-quinhas-version.mp3",
      "lancamento": "2026-10-29",
      "cor": "#e10600",
      "youtubeId": "Dw1rgr-jPEY",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/4g0GfL52el7wNI3HiCd4dk",
        "appleMusic": "https://music.apple.com/br/album/depois-da-meia-noite/6813154507?i=6813154508",
        "deezer": "https://www.deezer.com/track/4292153002",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HK5Y4D44",
        "tidal": "https://tidal.com/track/561949710",
        "tiktok": "https://www.tiktok.com/music/Depois-da-Meia-Noite-7686550443159160833",
        "instagram": "https://www.instagram.com/reels/audio/1538051508007218"
      }
    },
    {
      "id": "mais-tempo",
      "titulo": "Mais Tempo",
      "genero": "trap",
      "capa": "assets/covers/mais-tempo.webp",
      "preview": "assets/previews/mais-tempo.mp3",
      "lancamento": "2026-11-26",
      "cor": "#50C43C",
      "youtubeId": "q2kMYpGAizI",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/4YmUNjwwEjDiCWDJATBlKd",
        "appleMusic": "https://music.apple.com/br/album/mais-tempo/6831815332?i=6831815333",
        "deezer": "https://www.deezer.com/track/4397555421",
        "amazonMusic": "https://music.amazon.com.br/albums/B0HQQVH2ZN",
        "tidal": "https://tidal.com/track/576776938",
        "tiktok": "https://www.tiktok.com/music/Mais-Tempo-7705202209865500673",
        "instagram": "https://www.instagram.com/reels/audio/1152063013860184"
      }
    },
    {
      "id": "mais-tempo-pop",
      "titulo": "Mais Tempo",
      "versao": "Versão Pop",
      "genero": "pop",
      "capa": "assets/covers/mais-tempo-pop.webp",
      "preview": "assets/previews/mais-tempo-pop-version.mp3",
      "lancamento": "2026-12-07",
      "cor": "#50C43C",
      "youtubeId": "m_q1LoRQgYA",
      "plataformas": {
        "spotify": "https://open.spotify.com/track/3oHzAgxXHd2QoYl6qkT5yE",
        "appleMusic": "https://music.apple.com/br/album/mais-tempo/6835262500?i=6835262501",
        "deezer": "https://www.deezer.com/track/4416099141",
        "amazonMusic": "https://music.amazon.com.br/tracks/B0HRT9LBXL",
        "tidal": "https://tidal.com/track/579402179",
        "tiktok": "https://www.tiktok.com/music/Mais-Tempo-7708573826020132870",
        "instagram": "https://www.instagram.com/reels/audio/1856882015306321"
      }
    },
    {
      "id": "o-que-e-amar",
      "titulo": "O que é amar",
      "genero": "trap",
      "capa": "assets/covers/o-que-e-amar.webp",
      "preview": "assets/previews/o-que-e-amar.mp3",
      "lancamento": "2026-12-17",
      "cor": "#B8BCC4",
      "youtubeId": "YlHPi3E11c0"
    },
    {
      "id": "o-que-e-amar-pagode",
      "titulo": "O que é amar",
      "versao": "Versão Pagode",
      "genero": "pagode",
      "capa": "assets/covers/o-que-e-amar-pagode-v2.webp",
      "preview": "assets/previews/o-que-e-amar-pagode.mp3",
      "lancamento": "2026-12-14",
      "cor": "#F07818",
      "youtubeId": "Er2tc_xVz7M"
    },
    {
      "id": "linha-invisivel-pagode",
      "titulo": "Linha Invisível",
      "versao": "Versão Pagode",
      "genero": "pagode",
      "capa": "assets/covers/linha-invisivel-pagode.webp",
      "preview": "assets/previews/linha-invisivel-pagode-version.mp3",
      "lancamento": "2026-12-21",
      "cor": "#F07818",
      "youtubeId": "5e9J8qls-DA"
    },
    {
      "id": "mais-tempo-pagode",
      "titulo": "Mais Tempo",
      "versao": "Versão Pagode",
      "genero": "pagode",
      "capa": "assets/covers/mais-tempo-pagode.webp",
      "preview": "assets/previews/mais-tempo-pagode-version.mp3",
      "lancamento": "2026-12-24",
      "cor": "#F07818",
      "youtubeId": "zjgu89Ihs8g"
    }
  ]
};
