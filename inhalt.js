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

  // Weitere Plattformen (leer lassen = Platzhalter)
  links: {
    instagram:  "https://www.instagram.com/lunedi.band/",
    linktree:   "https://linktr.ee/lunedi.band",
    spotify:    "https://open.spotify.com/intl-de/artist/5McYGGGrottjRIGhBmKCHA?si=lUg1k8WKRtmvh5-WdKwoRA",   // gleicher Link wie oben reicht
    youtube:    "",   // Kanal-Link
    appleMusic: "",
    soundcloud: "https://soundcloud.com/lunedi-808391951?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    tiktok:     "",
    bandcamp:   "",
  },

  // ---------- VIDEOS ----------
  // Einfach den normalen YouTube-Link einfügen
  // (youtube.com/watch?v=..., youtu.be/..., oder Shorts – alles geht).
  videos: [
    { titel: "Live-Video",              link: "" },
    { titel: "Musikvideo / Release",    link: "" },
    { titel: "Live-Session / Akustik",  link: "" },
    { titel: "Live-Clip",               link: "" },
  ],

  // ---------- RELEASES (optional) ----------
  // z. B. { titel: "Songname", jahr: "2026", typ: "Single", link: "https://..." }
  releases: [],

  // ---------- REFERENZEN ----------
  referenzen: [
    "Festungsflimmern Würzburg",
    "Kunst-Nacht-Markt Hammelburg",
    "Ponyhof Frankfurt",
    "Theater Chambinzky Würzburg",
  ],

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
