// ============================================================
//  NÄCHSTER GIG – HIER TRÄGST DU DEN NÄCHSTEN AUFTRITT EIN
//  Danach speichern + pushen, dann zählt der Countdown auf der
//  Webseite bis zu diesem Zeitpunkt runter.
// ============================================================
//
//  datum:   "TT.MM.JJJJ HH:MM"   (deutsche Zeit), z. B. "14.03.2027 20:00"
//  ort:     optional, z. B. "Kulturklub, Würzburg"  (oder "" lassen)
//
//  Was angezeigt wird:
//    - Datum in der Zukunft  -> Countdown (Tage / Std / Min / Sek)
//    - am Gig-Abend (bis 6 Std. nach Beginn) -> "Heute live!"
//    - Datum leer oder vorbei -> "Neue Termine folgen bald"
//  Der Button führt immer auf den Linktree-Kurzlink (siehe inhalt.js → naechsterGig).

const NAECHSTER_GIG = {
  datum: "",
  ort:   "",
};
