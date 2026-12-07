// ============================================================
//  LUNEDÌ – PRESSEMAPPE: HIER TRÄGST DU ALLES EIN
//  Leere Felder ("") erscheinen auf der Seite als gestrichelter
//  Platzhalter und werden beim Drucken/PDF ausgeblendet.
// ============================================================

const INHALT = {

  // ---------- MUSIK ----------
  // Spotify-Künstler-Link, z. B. "https://open.spotify.com/artist/5McYGGGrottjRIGhBmKCHA?si=lUg1k8WKRtmvh5-WdKwoRA"
  // -> wird automatisch als Player eingebettet.
  spotify: "https://open.spotify.com/artist/5McYGGGrottjRIGhBmKCHA?si=lUg1k8WKRtmvh5-WdKwoRA",

  // Plattformen – erscheinen auf der Seite in zwei Gruppen:
  //   MUSIC:   Spotify, Apple Music, Amazon Music, Deezer, TIDAL, SoundCloud
  //   SOCIALS: Instagram, TikTok, Linktree
  // Leer lassen ("") = Kachel "Link folgt". Zeile löschen = Kachel verschwindet ganz.
  // (Möglich wären auch noch  youtube: "..."  und  bandcamp: "..." )
  links: {
    // --- Music ---
    spotify:     "https://open.spotify.com/intl-de/artist/5McYGGGrottjRIGhBmKCHA?si=lUg1k8WKRtmvh5-WdKwoRA",
    appleMusic:  "https://music.apple.com/us/artist/luned%C3%AC/1530740604",
    amazonMusic: "https://amazon.com/music/player/albums/B0H72WBVNN?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_dVelHWCcqyPBrYHIdPGRYbDBp",
    deezer:      "https://www.deezer.com/us/album/1018296121",
    tidal:       "https://tidal.com/album/538823999/u",
    soundcloud:  "https://soundcloud.com/lunedi-808391951?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    // --- Socials ---
    instagram:   "https://www.instagram.com/lunedi.band/",
    tiktok:      "",
    linktree:    "https://linktr.ee/lunedi.band",
  },

  // ---------- NÄCHSTER GIG ----------
  // Fester Linktree-Kurzlink: Das Ziel wird nur in Linktree geändert, hier bleibt der Link immer gleich.
  // Leer lassen ("") = der Bereich "Nächster Gig" wird ausgeblendet.
  naechsterGig: "https://tr.ee/EA97fD0pkg",

  // ---------- VIDEOS ----------
  // Einfach den normalen YouTube-Link einfügen
  // (youtube.com/watch?v=..., youtu.be/..., oder Shorts – alles geht).
  // Shorts erscheinen automatisch hochkant, normale Videos quer.
  // Alle Videos stehen nebeneinander in einer Leiste zum Seitwärts-Wischen/Scrollen.
  // Erzwingen geht mit z. B. { titel: "...", link: "...", format: "quer" }  (oder "hoch").
  videos: [
    { titel: "Pretty Soul – Live im Chambinzky",    link: "https://youtube.com/shorts/ROgc9Ti3RuY?is=SBRHv29XoeeSZX4a" },
    { titel: "Come Over You – Live im Chambinzky",  link: "https://youtube.com/shorts/JCAyFNlrg2c?is=UpZl46l16RFzo0f5" },
    { titel: "If You Say So – Live im Chambinzky",  link: "https://youtube.com/shorts/nSEoD1Ge5uo?is=qfuROYGDWZEKrMJ1" },
    { titel: "Iris (Goo Goo Dolls Cover) – Live beim Festungsflimmern", link: "https://youtube.com/shorts/uzAiGzrYCFU?is=z2FfciVtzuZLoJu8" },
    { titel: "Under Water – Live beim Festungsflimmern",    link: "https://youtube.com/shorts/cPtoEsTf1nI?is=ectZ0-GB4Y8parCm" },
    { titel: "Don't Stay – Live beim Festungsflimmern",     link: "https://youtube.com/shorts/DdoPLiUu8cU?is=GHp54JLZFeWVMMQb" },
    { titel: "Aurelia – Live beim Festungsflimmern",        link: "https://youtube.com/shorts/r_JEVLqfvCo?is=dP_P4p-qxZBHpyAQ" },
    { titel: "Come Over You – Live beim Festungsflimmern",  link: "https://youtube.com/shorts/CddlTegiaYc?is=8N6JCqHaWJTNm56h" },
  ],

  // ---------- RELEASES (optional) ----------
  // z. B. { titel: "Songname", jahr: "2026", typ: "Single", link: "https://..." }
  releases: [],

  // ---------- REFERENZEN ----------
  // name = Anzeige, link = Homepage der Location (link: "" = ohne Link)
  referenzen: [
    { name: "Festungsflimmern Würzburg",     link: "https://www.festungsflimmern.de/" },
    { name: "Theater Chambinzky Würzburg",   link: "https://www.chambinzky.com/" },
    { name: "Ponyhof Frankfurt",             link: "https://ponyhof-club.de/" },
    { name: "Kunst-Nacht-Markt Hammelburg",  link: "https://kulturbunt.de/" },
  ],

  // ---------- IMPRESSUM (Seite impressum.html) ----------
  // Verantwortliche Person und eine Anschrift, unter der Post zugestellt werden kann (kein Postfach).
  // E-Mail und Telefon kommen automatisch aus "kontakt" (unten).
  impressum: {
    name:      "Timo Rüttiger",   // z. B. "Max Mustermann"
    strasse:   "Semmelstraße 67",   // z. B. "Musterstraße 1"
    ort:       "97070 Würzburg",   // z. B. "97070 Würzburg"
  },

  // ---------- KONTAKT ----------
  kontakt: {
    name:    "Philipp W.",
    email:   "lunedi.band.music@gmail.com",
    telefon: "0157 39101646",
  },

  // ============================================================
  //  TECH RIDER
  //  Wird auf der Webseite (Abschnitt "Tech Rider") UND in der
  //  Druckversion techrider.html angezeigt. Einfach Texte ändern,
  //  Zeilen hinzufügen oder löschen.
  // ============================================================
  techRider: {
    untertitel: "Indie / Pop-Rock aus Würzburg",

    bandInfo: {
      email:   "lunedi.band.music@gmail.com",
      telefon: "0157/39101646",
      links:   "https://linktr.ee/lunedi.band",
    },

    // Stage Plot – Sicht von der Bühne Richtung Publikum.
    // Mögliche Symbole in "geraet": "Drumset", "Amp", "Mic", "Gitarre", "Pedalboard"
    stagePlot: {
      hinten: [
        { name: "Drums + BV",          geraet: ["Drumset", "Mic"] },
      ],
      vorne: [
        { name: "Guitar",              geraet: ["Amp", "Mic", "Pedalboard"] },
        { name: "Lead Vocal + Guitar", geraet: ["Mic", "Gitarre", "Pedalboard"] },
        { name: "Bass + BV",           geraet: ["Mic", "Amp", "Pedalboard"] },
      ],
    },

    // Input-Liste: [Signal, Quelle] – Kanalnummern werden automatisch gezählt
    inputs: [
      ["Kick",                                "Mic"],
      ["Snare",                               "Mic"],
      ["Hi-Hat",                              "Mic"],
      ["Tom 1",                               "Mic"],
      ["Floor Tom",                           "Mic"],
      ["Overhead L",                          "Mic"],
      ["Overhead R",                          "Mic"],
      ["Bass DI",                             "DI"],
      ["Bass Amp (optional)",                 "Mic"],
      ["Guitar DI Stage Left",                "DI"],
      ["Guitar Amp Stage Left (optional)",    "Mic"],
      ["Lead Guitar / Vocal Guitar DI",       "DI"],
      ["Lead Guitar / Vocal Guitar Amp (optional)", "Mic"],
      ["Lead Vocal",                          "Vocal Mic"],
      ["Bass Backing Vocal",                  "Vocal Mic"],
      ["Drum Backing Vocal",                  "Vocal Mic"],
    ],

    monitoring: {
      intro: "Lunedì kann sowohl mit In-Ear Monitoring als auch klassischen Wedges spielen.",
      inEar: [
        "Band bringt eigene In-Ear-Systeme mit",
        "Benötigt werden separate Aux Sends / Monitormixe vom FOH",
      ],
      // Bevorzugt: separate Mixe
      mixe: [
        ["Mix 1", "Lead Vocal + Guitar"],
        ["Mix 2", "Guitar"],
        ["Mix 3", "Bass + BV"],
        ["Mix 4", "Drums + BV"],
      ],
      minimum: "4 individuelle Mono-Mixes",
      fallbackText: "Falls keine ausreichenden Aux-Wege vorhanden:",
      fallback: [
        "4 Wedges bevorzugt",
        "Minimum 3 Wedges",
      ],
    },

    backline: {
      bandBringt: [
        "komplettes Drumset",
        "Gitarren / Bass",
        "Pedalboards",
        "eigenes In-Ear-System",
        "Gitarrenamps (optional)",
        "Bassamp (optional)",
        "2 Vocal Microphones (optional)",
      ],
      veranstalter: [
        "vollständige PA",
        "FOH inkl. Techniker",
        "Mikrofonierung für Drumkit",
        "3 Vocal-Mikrofone inkl. Stative",
        "Monitormischung / Aux Sends für IEM",
      ],
    },

    strom: {
      text: "min. 5× 230V Stromanschlüsse auf Bühne",
      punkte: ["Guitar", "Lead Vocal / Guitar", "Bass", "Drums", "IEM / Zusatzgeräte"],
    },

    soundcheck: "30–45 Minuten",
    notizen: [
      "Bitte technische Änderungen vorab kommunizieren.",
    ],
  },
};
