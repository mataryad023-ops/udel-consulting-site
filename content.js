/* ═══════════════════════════════════════════════════════════
   UDEL CONSULTING — content.js (template « Site Immersif »)
   ═══════════════════════════════════════════════════════════ */

window.SITE_CONTENT = {

  brand: {
    name: 'UDEL CONSULTING',
    title: 'UDEL CONSULTING — Conseil digital & intégration de solutions IA, Dakar',
    description: "UDEL CONSULTING accompagne les TPE et PME sénégalaises : comptabilité SYSCOHADA, fiscalité, social, et intégration de solutions IA (Cabinet OS, Clinique OS, agents IA).",
    kicker: 'UDEL CONSULTING — CONSEIL DIGITAL & IA, DAKAR',
    copyright: '© 2026 — DAKAR, SÉNÉGAL',
    signature: "L'UNIVERS DES ENTREPRISES LEADER",
    socials: [
      { label: 'WHATSAPP ↗', url: 'https://wa.me/221771662113' },
      { label: 'LINKEDIN ↗', url: 'https://www.linkedin.com/' }
    ]
  },

  nav: { proof: 'SOLUTIONS', universes: 'MÉTHODE', cta: 'ÉCHANGER' },

  hook: {
    line1: "L'IA qui gère,",
    line2a: 'vous qui',
    line2b: 'décidez.',
    image: 'images/hero.jpg',
    imageAlt: "Dirigeante et son équipe autour d'un tableau de bord, Dakar",
    floaters: [
      'images/fl-01.jpg', 'images/fl-02.jpg', 'images/fl-03.jpg', 'images/fl-04.jpg',
      'images/fl-05.jpg', 'images/fl-06.jpg', 'images/fl-07.jpg', 'images/fl-08.jpg',
      'images/fl-09.jpg', 'images/fl-10.jpg'
    ]
  },

  positioning: 'Conseil digital et IA — Dakar, Sénégal.',

  manifesto: {
    text: "UDEL CONSULTING structure, digitalise et automatise la gestion des TPE et PME. Là où le logiciel s'arrête, nos [[agents IA]] prennent le relais."
  },

  proof: {
    layout: 'bento',
    kicker: 'NOS SOLUTIONS',
    title: 'Des outils qui travaillent pour vous',
    sub: 'Deux plateformes métier et des agents IA, déployés et pilotés avec vous.',
    meta: "QUATRE BRIQUES — DAKAR → AFRIQUE DE L'OUEST",
    features: [
      { size: 'big',  illu: 'illustrations/fe-1.svg', title: 'Cabinet OS', meta: 'COMPTABILITÉ — FISCAL — SOCIAL' },
      { size: 'tall', illu: 'illustrations/fe-2.svg', title: 'Clinique OS', meta: 'SANTÉ — DOSSIERS & CAISSE' },
      { size: 'tall', illu: 'illustrations/fe-3.svg', title: 'Agents IA', meta: 'AUTOMATISATION — MÉTIER' },
      { size: 'big',  illu: 'illustrations/fe-4.svg', title: 'Conseil & conformité', meta: 'SYSCOHADA — OHADA — CGI' }
    ]
  },

  motto: {
    kicker: 'CE QUI GUIDE CHAQUE MISSION',
    words: [
      { word: 'Structurer', hint: 'Des bases comptables et juridiques solides.' },
      { word: 'Digitaliser', hint: 'Des outils qui remplacent la feuille de calcul.' },
      { word: 'Automatiser', hint: 'Des agents IA qui travaillent pendant que vous décidez.' }
    ]
  },

  universes: {
    introA: 'Un',
    introB: 'projet,',
    introC: '3 étapes.',
    cta: 'Échanger →',
    image: 'images/process.jpg',
    items: [
      { name: 'Diagnostic', meta: 'AUDIT — 01', desc: 'Nous cartographions vos processus, vos données et vos obligations.' },
      { name: 'Mise en place', meta: 'DÉPLOIEMENT — 02', desc: 'Nous installons Cabinet OS, Clinique OS ou un agent IA, et formons vos équipes.' },
      { name: 'Pilotage', meta: 'SUIVI — 03', desc: 'Vous décidez sur des tableaux de bord clairs ; nous restons à vos côtés.' }
    ]
  },

  testimonial: {
    kicker: 'CLINIQUE — DAKAR',
    figure: '−70',
    unit: '%',
    quote: "Avant, on ressaisissait tout à la main. Aujourd'hui le dossier patient et la caisse se remplissent seuls, et je vois mes chiffres en direct.",
    author: 'DIRECTRICE DE CLINIQUE — DAKAR'
  },

  objections: {
    items: ['Pas de jargon.', "Pas d'usine à gaz.", "Pas d'engagement."],
    finale: 'Juste',
    pill: 'des résultats.'
  },

  contact: {
    kicker: 'UN PROJET EN TÊTE ?',
    email: 'contact@udelconsulting.com',
    reassurance: 'RÉPONSE SOUS 24 H — PREMIER ÉCHANGE GRATUIT'
  },

  trail: [
    'images/tr-01.jpg', 'images/tr-02.jpg', 'images/tr-03.jpg', 'images/tr-04.jpg',
    'images/tr-05.jpg', 'images/tr-06.jpg', 'images/tr-07.jpg', 'images/tr-08.jpg',
    'images/tr-09.jpg', 'images/tr-10.jpg', 'images/tr-11.jpg', 'images/tr-12.jpg',
    'images/tr-13.jpg', 'images/tr-14.jpg', 'images/tr-15.jpg', 'images/tr-16.jpg',
    'images/tr-17.jpg', 'images/tr-18.jpg', 'images/tr-19.jpg', 'images/tr-20.jpg'
  ]
};

/* ═══════════════════════════════════════════════════════════
   INJECTION — NE PAS MODIFIER (remplit le DOM avant app.js)
   ═══════════════════════════════════════════════════════════ */
(() => {
  const C = window.SITE_CONTENT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };

  document.title = C.brand.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', C.brand.description);

  // chrome
  set('.loader-wordmark', C.brand.name);
  set('.dock-wordmark .dock-name', C.brand.name);
  set('.dock-link[href="#travaux"]', C.nav.proof);
  set('.dock-link[href="#explorer"]', C.nav.universes);
  set('.dock-cta', C.nav.cta);

  // 1 · accroche
  set('#heroKicker', C.brand.kicker);
  set('#heroLine1', C.hook.line1);
  const hls = $$('#heroLine2 .hl');
  if (hls.length === 2) { hls[0].textContent = C.hook.line2a; hls[1].textContent = C.hook.line2b; }
  const g1 = $('#grow1 img');
  if (g1) { g1.src = C.hook.image; g1.alt = C.hook.imageAlt; }
  $$('.floaters .fl img').forEach((img, i) => { if (C.hook.floaters[i]) img.src = C.hook.floaters[i]; });

  // 2 · positionnement (un span par mot)
  const intro = $('#spotIntro');
  if (intro) intro.innerHTML = C.positioning.split(' ').map((w) => `<span>${w}</span>`).join(' ');

  // 3 · démarche
  const fill = $('#fillText');
  if (fill) {
    fill.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="boxed" id="boxedPhrase">$1<svg class="box-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="boxPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>'
    );
  }

  // 4 · preuve : masonry (8 photos) ou bento (4 features big/tall/tall/big)
  const head = $$('.coll-head > *');
  if (head.length === 4) {
    head[0].textContent = C.proof.kicker;
    head[1].textContent = C.proof.title;
    head[2].textContent = C.proof.sub;
    head[3].textContent = C.proof.meta;
  }
  const grid = $('#collGrid');
  if (grid && C.proof.layout === 'bento') {
    grid.className = 'bento-grid';
    grid.innerHTML = C.proof.features.map((f) =>
      `<figure class="card${f.size ? ' b-' + f.size : ''}"><div class="card-img"><img src="${f.illu}" alt="${f.title}"></div><figcaption>${f.title}<span class="mono">${f.meta}</span></figcaption></figure>`
    ).join('');
  } else if (grid) {
    grid.className = 'coll-grid';
    const SPEEDS = [-0.05, 0.06, -0.028, 0.085];
    grid.innerHTML = SPEEDS.map((s, ci) =>
      `<div class="col" data-pspeed="${s}">` +
      C.proof.projects.slice(ci * 2, ci * 2 + 2).map((p) =>
        `<figure class="card"><div class="card-img"><img src="${p.img}" alt="${p.title} — ${p.meta}"></div><figcaption>${p.title}<span class="mono">${p.meta}</span></figcaption></figure>`
      ).join('') + '</div>'
    ).join('');
  }

  // 5 · devise (train de mots-clés)
  set('#mottoKicker', C.motto.kicker);
  const mtrack = $('#mottoTrack');
  if (mtrack) mtrack.innerHTML = C.motto.words.map((w) => `<span class="mw">${w.word}</span>`).join('');

  // 6-7 · processus immersif (visuels posés un à un)
  set('#nw1', C.universes.introA);
  set('#nw2', C.universes.introB);
  set('#nw3', C.universes.introC);
  const g2 = $('#grow2 img');
  if (g2) g2.src = C.universes.image || (C.universes.items[0] || {}).img || g2.src;
  const psteps = $('#psteps');
  if (psteps) {
    psteps.innerHTML = C.universes.items.map((u) =>
      `<div class="pstep"><span class="pstep-meta mono ash">${u.meta}</span><h3>${u.name}</h3><p>${u.desc || ''}</p></div>`
    ).join('');
  }
  const sCta = $('#stepsCtaLink');
  if (sCta) sCta.childNodes[0].textContent = C.universes.cta;

  // 8 · preuve sociale — le chiffre qui frappe
  set('#figKicker', C.testimonial.kicker || '');
  const figM = String(C.testimonial.figure || '').trim().match(/^([^\d.,+-]*[+\u2212-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.testimonial.unit || '');
  set('#quoteText', C.testimonial.quote);
  set('#quoteAuthor', C.testimonial.author);

  // 9 · objections
  C.objections.items.forEach((t, i) => set('#fs' + (i + 1), t));
  const fs4 = $('#fs4');
  if (fs4) {
    fs4.innerHTML = `${C.objections.finale} <span class="pill" id="pillPhrase">${C.objections.pill}<svg class="pill-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="pillPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>`;
  }
  $$('#trail img').forEach((img, i) => { img.src = C.trail[i % C.trail.length]; });

  // 10 · conversion
  set('.footer-kicker', C.contact.kicker);
  const mail = $('.footer-mail');
  if (mail) { mail.href = 'mailto:' + C.contact.email; mail.querySelector('.footer-mail-text').textContent = C.contact.email; }
  set('.footer-reassurance', C.contact.reassurance);
  const fname = $('#footerName');
  if (fname) { fname.textContent = C.brand.name; fname.setAttribute('aria-label', C.brand.name); }
  const bottom = $$('.footer-bottom > p');
  if (bottom.length === 3) {
    bottom[0].textContent = C.brand.copyright;
    bottom[1].innerHTML = C.brand.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('&nbsp;&nbsp;&nbsp;');
    bottom[2].textContent = C.brand.signature;
  }
})();
