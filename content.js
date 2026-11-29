/* ═══════════════════════════════════════════════════════════
   UDEL CONSULTING — content.js
   Positionnement : structure d'accompagnement des TPE, PME
   et organisations. 4 axes d'intervention. Charte UDEL.
   ═══════════════════════════════════════════════════════════ */

window.SITE_CONTENT = {

  brand: {
    name: 'UDEL CONSULTING',
    title: "UDEL CONSULTING : structure d'accompagnement des TPE, PME et organisations, Dakar",
    description: "UDEL CONSULTING accompagne les TPE, PME et organisations : structuration et gestion financière, conformité fiscale et sociale, digitalisation et IA, renforcement des capacités.",
    kicker: "UDEL CONSULTING · STRUCTURE D'ACCOMPAGNEMENT · DAKAR",
    copyright: '© 2026 · DAKAR, SÉNÉGAL',
    signature: "L'UNIVERS DES ENTREPRISES LEADER",
    socials: [
      { label: 'WHATSAPP ↗', url: 'https://wa.me/221771662113' },
      { label: 'LINKEDIN ↗', url: 'https://www.linkedin.com/company/udel-consulting/' }
    ]
  },

  nav: { proof: 'AXES', universes: 'MÉTHODE', cta: 'ÉCHANGER' },

  hook: {
    line1: 'Structurer, sécuriser,',
    line2a: 'faire grandir',
    line2b: 'votre organisation.',
    image: 'images/hero.jpg?v=2',
    imageAlt: "Une équipe au travail dans un bureau, Dakar",
    floaters: [
      'images/fl-01.jpg', 'images/fl-02.jpg', 'images/fl-03.jpg', 'images/fl-04.jpg',
      'images/fl-05.jpg', 'images/fl-06.jpg', 'images/fl-07.jpg', 'images/fl-08.jpg',
      'images/fl-09.jpg', 'images/fl-10.jpg'
    ]
  },

  positioning: 'Structuration · Conformité · Digitalisation · Compétences.',

  manifesto: {
    text: "UDEL CONSULTING est une structure d'accompagnement. Nous aidons les TPE, PME et organisations à structurer leur gestion, à tenir leurs obligations fiscales et sociales, à digitaliser leurs processus et à renforcer les compétences de leurs équipes. [[Une approche pragmatique]] : des solutions concrètes, mesurées à votre taille."
  },

  proof: {
    layout: 'bento',
    kicker: "NOS AXES D'INTERVENTION",
    title: 'Quatre domaines au service de votre performance',
    sub: 'Des interventions concrètes, adaptées à votre taille et à vos priorités.',
    meta: "QUATRE AXES · DAKAR → AFRIQUE DE L'OUEST",
    features: [
      { size: 'big',  illu: 'illustrations/fe-1.svg', title: 'Structuration et gestion financière', meta: 'ORGANISATION · PILOTAGE · REPORTING' },
      { size: 'tall', illu: 'illustrations/ax-2.svg', title: 'Conformité fiscale et sociale', meta: 'OBLIGATIONS · DÉCLARATIONS · RÉGULARISATIONS' },
      { size: 'tall', illu: 'illustrations/fe-3.svg', title: 'Digitalisation et intégration de l\'IA', meta: 'PROCESSUS · AUTOMATISATION · OUTILS' },
      { size: 'big',  illu: 'illustrations/ax-4.svg', title: 'Renforcement des capacités', meta: 'FORMATIONS · GESTION ET OUTILS · IA' }
    ]
  },

  motto: {
    kicker: 'CE QUI GUIDE CHAQUE MISSION',
    words: [
      { word: 'Structurer', hint: 'Des bases de gestion solides.' },
      { word: 'Conformer', hint: 'Des obligations tenues et à jour.' },
      { word: 'Digitaliser', hint: 'Des outils qui remplacent le manuel.' },
      { word: 'Transmettre', hint: 'Des équipes formées et autonomes.' }
    ]
  },

  universes: {
    introA: 'Notre',
    introB: 'méthode,',
    introC: 'en 4 temps.',
    cta: 'Échanger →',
    image: 'images/process.jpg?v=3',
    items: [
      { name: 'Diagnostic', meta: 'AUDIT · 01', desc: 'Nous cartographions votre organisation, vos obligations et vos priorités.' },
      { name: 'Structuration', meta: 'ORGANISATION · 02', desc: 'Nous posons les procédures, les outils et les bases comptables et fiscales.' },
      { name: 'Mise en œuvre', meta: 'DÉPLOIEMENT · 03', desc: 'Nous déployons les solutions, formons vos équipes et automatisons le répétitif.' },
      { name: 'Suivi', meta: 'PILOTAGE · 04', desc: 'Nous suivons les indicateurs et ajustons avec vous, mois après mois.' }
    ]
  },

  publics: {
    items: [
      { name: 'TPE', desc: "Très petites entreprises : poser les bases, tenir la conformité, gagner du temps." },
      { name: 'PME', desc: "Structurer la gestion, piloter par les chiffres et préparer la croissance." },
      { name: 'Organisations', desc: "Associations, ONG et projets : transparence, reporting et conformité." },
      { name: 'Professions réglementaires', desc: "Santé, professions libérales : dossiers, obligations et traçabilité." },
      { name: 'Entrepreneurs', desc: "Créateurs et porteurs de projets : partir sur des fondations saines." },
      { name: 'Professionnels', desc: "Gestionnaires et collaborateurs : monter en compétences, outils et IA." }
    ]
  },

  digital: {
    title: 'La digitalisation et l\'IA comme leviers',
    items: [
      { tag: 'PRODUCTION COMPTABLE', name: 'Cabinet OS', desc: "Plateforme de production comptable et de pilotage : saisie, déclarations et tableaux de bord au même endroit.", url: 'cabinet-os.html' },
      { tag: 'SANTÉ', name: 'Clinique OS', desc: "Gestion des dossiers patients et de la caisse, pensée pour les structures de santé.", url: 'clinique-os.html' },
      { tag: 'AUTOMATISATION', name: 'Agents IA', desc: "Des agents déployés dans votre organisation : Hermes Agent pour l'entrepreneur, Claude pour les équipes.", url: 'agents-ia.html' }
    ]
  },

  references: {
    kicker: 'NOS RÉFÉRENCES',
    figure: '30',
    unit: '+',
    text: "Plus de 30 organisations accompagnées dans des secteurs variés : santé, professions réglementaires, cinéma et audiovisuel, commerce, formation professionnelle et start-up.",
    author: 'UDEL CONSULTING · DAKAR',
    clients: [
      { name: 'Sama Chef', sector: 'COMMERCE · FORMATION PROFESSIONNELLE', url: 'https://samachef.com', logo: 'images/clients/samachef.png' },
      { name: 'Tangerine Production', sector: 'CINÉMA & AUDIOVISUEL', url: 'https://tangerine-prod.com', logo: '' },
      { name: 'Plumes du Monde', sector: 'ÉDUCATION', url: 'https://plumesdumonde.com', logo: 'images/clients/plumes.svg' },
      { name: 'SODGE SARL', sector: 'BTP · IMMOBILIER', url: 'http://sod.sn', logo: '' },
      { name: 'IT LANDS EXPORT', sector: 'SERVICES INFORMATIQUES', url: '', logo: '' },
      { name: 'Noura Group', sector: 'COMMERCE', url: '', logo: '' },
      { name: 'Clinique Maimouna Touré', sector: 'SANTÉ', url: '', logo: '' },
      { name: 'Mona Immo', sector: 'IMMOBILIER', url: 'https://monaimmo.com', logo: 'images/clients/monaimmo.png' },
      { name: 'Surfrider Foundation Sénégal', sector: 'ASSOCIATION · LITTORAL (NON LUCRATIF)', url: 'https://surfrider.sn', logo: '' }
    ]
  },

  objections: {
    items: ['Pas de jargon.', "Pas d'usine à gaz.", "Pas d'engagement inutile."],
    finale: 'Juste',
    pill: 'des résultats.'
  },

  contact: {
    kicker: 'PARLONS DE VOTRE PROJET.',
    email: 'contact@udelconsulting.com',
    phone: '+221 77 166 21 13',
    phoneHref: 'tel:+221771662113',
    reassurance: 'RÉPONSE SOUS 24 H · PREMIER ÉCHANGE GRATUIT'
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
   INJECTION — remplit le DOM avant app.js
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

  // 2 · positionnement
  const intro = $('#spotIntro');
  if (intro) intro.innerHTML = C.positioning.split(' ').map((w) => `<span>${w}</span>`).join(' ');

  // 3 · manifeste
  const fill = $('#fillText');
  if (fill) {
    fill.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="boxed" id="boxedPhrase">$1<svg class="box-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="boxPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>'
    );
  }

  // 4 · axes d'intervention (bento)
  const head = $$('.coll-head > *');
  if (head.length === 4) {
    head[0].textContent = C.proof.kicker;
    head[1].textContent = C.proof.title;
    head[2].textContent = C.proof.sub;
    head[3].textContent = C.proof.meta;
  }
  const grid = $('#collGrid');
  if (grid) {
    grid.className = 'bento-grid';
    grid.innerHTML = C.proof.features.map((f) =>
      `<figure class="card${f.size ? ' b-' + f.size : ''}"><div class="card-img"><img src="${f.illu}" alt="${f.title}"></div><figcaption>${f.title}<span class="mono">${f.meta}</span></figcaption></figure>`
    ).join('');
  }

  // 5 · devise
  set('#mottoKicker', C.motto.kicker);
  const mtrack = $('#mottoTrack');
  if (mtrack) mtrack.innerHTML = C.motto.words.map((w) => `<span class="mw">${w.word}</span>`).join('');

  // 5b · publics cibles
  const pg = $('#pubGrid');
  if (pg) pg.innerHTML = C.publics.items.map((p) =>
    `<article class="pub-card"><h3>${p.name}</h3><p>${p.desc}</p></article>`).join('');

  // 6 · méthode (4 étapes)
  set('#nw1', C.universes.introA);
  set('#nw2', C.universes.introB);
  set('#nw3', C.universes.introC);
  const g2 = $('#grow2 img');
  if (g2) g2.src = C.universes.image || g2.src;
  const psteps = $('#psteps');
  if (psteps) {
    psteps.innerHTML = C.universes.items.map((u) =>
      `<div class="pstep"><span class="pstep-meta mono ash">${u.meta}</span><h3>${u.name}</h3><p>${u.desc || ''}</p></div>`
    ).join('');
  }
  const sCta = $('#stepsCtaLink');
  if (sCta) sCta.childNodes[0].textContent = C.universes.cta;

  // 6b · digitalisation et IA
  const dg = $('#digGrid');
  if (dg) dg.innerHTML = C.digital.items.map((d) =>
    `<article class="dig-card"><span class="mono ash">${d.tag}</span><h3>${d.name}</h3><p>${d.desc}</p>${d.url ? `<a class="dig-link mono" href="${d.url}">DÉCOUVRIR →</a>` : ''}</article>`).join('');

  // 7 · références — le chiffre qui frappe
  set('#figKicker', C.references.kicker || '');
  const figM = String(C.references.figure || '').trim().match(/^([^\d.,+-]*[+\u2212-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.references.unit || '');
  set('#quoteText', C.references.text);
  set('#quoteAuthor', C.references.author);

  // 7b · mur des clients
  const lw = $('#logoWall');
  if (lw) lw.innerHTML = C.references.clients.map((c) =>
    `<div class="logo-chip">${c.logo ? `<div class="cl-wrap"><img class="cl" src="${c.logo}" alt="${c.name}"></div>` : `<span class="nm">${c.name}</span>`}<span class="sec">${c.sector}</span>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗</a>` : ''}</div>`).join('');

  // 8 · objections
  C.objections.items.forEach((t, i) => set('#fs' + (i + 1), t));
  const fs4 = $('#fs4');
  if (fs4) {
    fs4.innerHTML = `${C.objections.finale} <span class="pill" id="pillPhrase">${C.objections.pill}<svg class="pill-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="pillPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>`;
  }
  $$('#trail img').forEach((img, i) => { img.src = C.trail[i % C.trail.length]; });

  // 9 · contact
  set('.footer-kicker', C.contact.kicker);
  const mail = $('.footer-mail');
  if (mail) { mail.href = 'mailto:' + C.contact.email; mail.querySelector('.footer-mail-text').textContent = C.contact.email; }
  const ph = $('.footer-phone');
  if (ph) { ph.href = C.contact.phoneHref; ph.textContent = C.contact.phone; }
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
