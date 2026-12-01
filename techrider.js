// Baut die Tech-Rider-Bausteine aus INHALT.techRider (siehe inhalt.js).
// Wird von index.html und techrider.html benutzt – hier muss man nichts bearbeiten.
const TR = (function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const liste = arr => '<ul class="tr-liste">' + (arr || []).map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';

  const SYM = {
    drumset: '<svg viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="24" cy="27" rx="10" ry="9"/><ellipse cx="24" cy="27" rx="4" ry="3.5"/><ellipse cx="11" cy="17" rx="5" ry="3"/><ellipse cx="37" cy="17" rx="5" ry="3"/><path d="M2 8h12M34 8h12M8 8v28M40 8v28M11 20v16M37 20v16"/></svg>',
    amp: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="5" width="28" height="31" rx="2.5"/><path d="M6 12h28"/><circle cx="20" cy="24" r="7"/><circle cx="12" cy="8.5" r="1" fill="currentColor"/><circle cx="16" cy="8.5" r="1" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="17" y="3" width="6" height="10" rx="3"/><path d="M20 13v23M12 37h16M20 22l-7 4"/></svg>',
    gitarre: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M22 18L34 6M31 3l6 6"/><path d="M19.5 15.5c-2.5-2.5-6.5-2-8 .5-.8 1.3-.4 2.6-1.8 3.4-2.6 1.4-5 2.6-5.3 5.8-.4 4.4 4.5 9.3 8.9 8.9 3.2-.3 4.4-2.7 5.8-5.3.8-1.4 2.1-1 3.4-1.8 2.5-1.5 3-5.5.5-8z"/><circle cx="15" cy="25" r="2"/></svg>',
    pedalboard: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="15" width="34" height="13" rx="2"/><circle cx="11" cy="21.5" r="2.2"/><circle cx="20" cy="21.5" r="2.2"/><circle cx="29" cy="21.5" r="2.2"/></svg>',
  };
  const sym = name => SYM[String(name).toLowerCase()] || SYM.mic;

  const ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/></svg>',
    blitz: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    ohr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9a6 6 0 1112 0c0 3-2 4-3 5.5S14 18 12 19.5 8 20 8 18"/><path d="M10 9a2 2 0 114 0c0 1.5-1.5 2-1.5 3.5"/></svg>',
    wedge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 19l3-12h15l-2 12z"/><circle cx="12.5" cy="13" r="2.5"/></svg>',
    uhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 9h8M8 13h5"/></svg>',
  };

  function karten(t) {
    const anzMix = (t.monitoring && t.monitoring.mixe || []).length;
    const anzStrom = (t.strom && t.strom.punkte || []).length;
    const sc = String(t.soundcheck || '').replace(/\s*Minuten?|\s*Min\.?/i, '′');
    return `<div class="tr-karten">
      <div class="tr-karte"><div class="zahl">${(t.inputs || []).length}</div><div class="was">Inputs (inkl. optionaler Amp-Mics)</div></div>
      <div class="tr-karte"><div class="zahl">${anzMix}</div><div class="was">separate Monitor-Mixe (In-Ear bevorzugt)</div></div>
      <div class="tr-karte"><div class="zahl">${anzStrom}×</div><div class="was">230 V Strom auf der Bühne</div></div>
      <div class="tr-karte"><div class="zahl">${esc(sc)}</div><div class="was">Soundcheck bevorzugt</div></div>
    </div>`;
  }

  function bandInfo(t) {
    const b = t.bandInfo || {};
    const tel = String(b.telefon || '').replace(/[^\d+]/g, '').replace(/^0/, '+49');
    const kurz = u => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
    let h = '<div class="tr-bandinfo">';
    if (b.email) h += `<div><span class="ic">${ICON.mail}</span><span class="k">E-Mail</span><a href="mailto:${esc(b.email)}">${esc(b.email)}</a></div>`;
    if (b.telefon) h += `<div><span class="ic">${ICON.tel}</span><span class="k">Telefon</span><a href="tel:${tel}">${esc(b.telefon)}</a></div>`;
    if (b.links) h += `<div><span class="ic">${ICON.link}</span><span class="k">Musik &amp; Socials</span><a href="${esc(b.links)}" target="_blank" rel="noopener">${esc(kurz(b.links))}</a></div>`;
    return h + '</div>';
  }

  function position(p) {
    return `<div class="tr-pos">
      <div class="tr-symbole">${(p.geraet || []).map(g => `<span class="tr-sym s-${esc(String(g).toLowerCase())}" title="${esc(g)}">${sym(g)}</span>`).join('')}</div>
      <div class="tr-posname">${esc(p.name)}</div>
      <div class="tr-posgeraet">${(p.geraet || []).map(esc).join(' · ')}</div>
    </div>`;
  }

  function stagePlot(t) {
    const s = t.stagePlot || {};
    return `<div class="tr-buehne">
      <div class="tr-reihe">${(s.hinten || []).map(position).join('')}</div>
      <div class="tr-linie"></div>
      <div class="tr-reihe">${(s.vorne || []).map(position).join('')}</div>
      <div class="tr-publikum"><span>Publikum</span></div>
    </div>`;
  }

  function inputs(t) {
    return `<table class="tr-tabelle"><thead><tr><th>CH</th><th>Signal</th><th>Source</th></tr></thead><tbody>` +
      (t.inputs || []).map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('') +
      `</tbody></table>`;
  }

  function strom(t) {
    const s = t.strom || {};
    return `<p class="tr-text"><b>Benötigt:</b> ${esc(s.text)}</p>
      <div class="tr-strom">${(s.punkte || []).map(p => `<div><span class="ic">${ICON.blitz}</span>${esc(p)}</div>`).join('')}</div>`;
  }

  function monitoring(t) {
    const m = t.monitoring || {};
    return `<p class="tr-text">${esc(m.intro)}</p>
      <div class="tr-mon">
        <div>
          <div class="tr-unter"><span class="ic">${ICON.ohr}</span>In-Ear</div>
          ${liste(m.inEar)}
          <div class="tr-mixe">
            <div class="tr-mixkopf">Bevorzugt: ${(m.mixe || []).length} separate Mixes</div>
            ${(m.mixe || []).map(x => `<div class="tr-mix"><span>${esc(x[0])}</span>${esc(x[1])}</div>`).join('')}
          </div>
          ${m.minimum ? `<p class="tr-text klein"><b>Minimum:</b> ${esc(m.minimum)}</p>` : ''}
        </div>
        <div>
          <div class="tr-unter"><span class="ic">${ICON.wedge}</span>Fallback (Wedges)</div>
          <p class="tr-text klein">${esc(m.fallbackText)}</p>
          ${liste(m.fallback)}
        </div>
      </div>`;
  }

  function backline(t) {
    const b = t.backline || {};
    return `<div class="tr-back">
      <div><div class="tr-unter">Band bringt mit</div>${liste(b.bandBringt)}</div>
      <div><div class="tr-unter">Benötigt vom Veranstalter</div>${liste(b.veranstalter)}</div>
    </div>`;
  }

  function notizen(t) {
    let n = '';
    if (t.soundcheck) n += `<div><span class="ic">${ICON.uhr}</span>Soundcheck bevorzugt: ${esc(t.soundcheck)}</div>`;
    (t.notizen || []).forEach(x => { n += `<div><span class="ic">${ICON.info}</span>${esc(x)}</div>`; });
    return `<div class="tr-notizen">${n}</div>`;
  }

  return { karten, bandInfo, stagePlot, inputs, strom, monitoring, backline, notizen, esc };
})();
