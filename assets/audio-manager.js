/* Immersion sonore facultative de Dragonballogie.
   - désactivée par défaut, aucun son avant consentement explicite ;
   - choix mémorisé dans localStorage (db-sound-choice, db-sound-volume) ;
   - fichiers chargés à la demande depuis /assets/audio/ (registre : sounds.json) ;
   - un seul son à la fois ; un fichier absent ne bloque jamais le site. */
const K_CHOIX = 'db-sound-choice', K_VOL = 'db-sound-volume', K_DEBUG = 'db-sound-debug', K_ATTENTE = 'db-sound-pending';
const DOSSIER = '/assets/audio/', REGISTRE = DOSSIER + 'sounds.json';
const MIMES = { mp3: 'audio/mpeg', ogg: 'audio/ogg', oga: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', webm: 'audio/webm' };

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const ss = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
};

let registre = null, promesse = null, actif = false, volume = 0.5, courant = null, dernier = { nom: '', t: 0 }, debug = false, ctxAudio = null, montee = false;
const manquants = new Set();
let ui = {};

const ICONES = {
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 010 6M18.2 6.5a7.8 7.8 0 010 11"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  reglage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
};

/* ---------- registre ---------- */
function chargerRegistre() {
  if (promesse) return promesse;
  promesse = fetch(REGISTRE, { credentials: 'same-origin' })
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(j => { registre = j || {}; if (!registre.evenements) registre.evenements = {}; if (!registre.declencheurs) registre.declencheurs = []; return registre; })
    .catch(() => { registre = { evenements: {}, declencheurs: [] }; return registre; });
  return promesse;
}

function source(def) {
  const liste = Array.isArray(def.fichiers) ? def.fichiers : (def.fichier ? [def.fichier] : []);
  if (!liste.length) return null;
  const test = document.createElement('audio');
  for (const f of liste) {
    const ext = String(f).split('.').pop().toLowerCase();
    if (!test.canPlayType || !MIMES[ext] || test.canPlayType(MIMES[ext])) return /^(\/|https?:)/.test(f) ? f : DOSSIER + f;
  }
  return null;
}

/* ---------- bip de contrôle (mode ?sondebug=1 uniquement) ---------- */
function bip(nom) {
  try {
    ctxAudio = ctxAudio || new (window.AudioContext || window.webkitAudioContext)();
    let h = 0; for (const c of nom) h = (h * 31 + c.charCodeAt(0)) % 360;
    const o = ctxAudio.createOscillator(), g = ctxAudio.createGain();
    o.frequency.value = 330 + h * 2; o.type = 'sine';
    g.gain.value = Math.max(0.0001, volume * 0.25);
    o.connect(g); g.connect(ctxAudio.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ctxAudio.currentTime + 0.18); o.stop(ctxAudio.currentTime + 0.2);
  } catch (e) {}
}

/* ---------- lecture ---------- */
function arreter() {
  if (courant) { try { courant.pause(); courant.currentTime = 0; } catch (e) {} courant = null; }
}

function jouer(nom, opts) {
  opts = opts || {};
  if (!actif || !nom) return false;
  if (!registre) { chargerRegistre().then(() => jouer(nom, opts)); return false; }
  const def = registre.evenements[nom];
  if (!def) { if (debug) console.info('[son] événement inconnu :', nom); return false; }
  const maintenant = Date.now(), delai = def.delaiMin == null ? 250 : def.delaiMin;
  if (dernier.nom === nom && maintenant - dernier.t < delai) return false;
  dernier = { nom: nom, t: maintenant };
  const src = manquants.has(nom) ? null : source(def);
  if (!src) { if (debug) { console.info('[son] pas de fichier pour', nom, '(bip de contrôle)'); bip(nom); } return false; }
  arreter();
  const a = new Audio();
  a.preload = 'auto';
  a.volume = Math.min(1, Math.max(0, volume * (def.volume == null ? 1 : def.volume)));
  a.addEventListener('error', () => { manquants.add(nom); if (courant === a) courant = null; if (debug) { console.info('[son] fichier introuvable :', src); bip(nom); } });
  a.addEventListener('ended', () => { if (courant === a) courant = null; });
  a.src = src;
  courant = a;
  try {
    const p = a.play();
    if (p && p.catch) p.catch(err => {
      if (courant === a) courant = null;
      if (err && err.name === 'NotAllowedError' && opts.attendreGeste) attendreGeste(nom);
    });
  } catch (e) {}
  return true;
}

/* lecture refusée faute de geste (arrivée sur une page) : on rejoue au premier toucher, pendant 10 s */
function attendreGeste(nom) {
  const t0 = Date.now();
  const rejouer = () => { cleanup(); if (Date.now() - t0 < 10000) jouer(nom); };
  const cleanup = () => ['pointerdown', 'keydown'].forEach(ev => document.removeEventListener(ev, rejouer, true));
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, rejouer, { capture: true, once: true }));
}

/* ---------- état et réglages ---------- */
function activer(source_) {
  actif = true; ls.set(K_CHOIX, 'on');
  chargerRegistre();
  majUI();
  if (source_ !== 'synchro') jouer('activation');
}
function desactiver() {
  actif = false; ls.set(K_CHOIX, 'off'); arreter(); fermerReglage(); majUI();
}
function regler(v) {
  volume = Math.min(1, Math.max(0, v)); ls.set(K_VOL, String(volume));
  if (courant) { try { courant.volume = volume; } catch (e) {} }
}

/* ---------- interface : icône dans le bandeau ---------- */
function majUI() {
  if (!ui.bouton) return;
  ui.bouton.setAttribute('aria-pressed', String(actif));
  ui.bouton.setAttribute('aria-label', actif ? 'Désactiver l’immersion sonore' : 'Activer l’immersion sonore');
  ui.bouton.title = actif ? 'Sons activés : cliquer pour couper' : 'Sons coupés : cliquer pour activer l’immersion sonore';
  ui.bouton.innerHTML = actif ? ICONES.on : ICONES.off;
  ui.conteneur.classList.toggle('sn-son-actif', actif);
  ui.reglage.hidden = !actif;
}
function ouvrirReglage() { ui.pop.hidden = false; ui.reglage.setAttribute('aria-expanded', 'true'); }
function fermerReglage() { if (!ui.pop) return; ui.pop.hidden = true; ui.reglage && ui.reglage.setAttribute('aria-expanded', 'false'); }

function styles() {
  if (document.getElementById('sn-son-style')) return;
  const s = document.createElement('style'); s.id = 'sn-son-style';
  s.textContent = `
.sn-son{position:relative;display:flex;align-items:center;flex:none;margin:0 2px}
.sn-son button{font-family:inherit;cursor:pointer;color:#fff;background:transparent;border:0;display:inline-grid;place-items:center;padding:0}
.sn-son-b{width:38px;height:38px;border-radius:50%}
.sn-son-b svg{width:21px;height:21px}
.sn-son-b:hover,.sn-son-r:hover{background:rgba(255,255,255,.14)}
.sn-son-actif .sn-son-b{color:#ffc531}
.sn-son-r{width:22px;height:30px;border-radius:8px;margin-left:-4px}
.sn-son-r svg{width:14px;height:14px}
.sn-son button:focus-visible,.sn-son-inv button:focus-visible,.sn-son-pop input:focus-visible{outline:3px solid #ffc531;outline-offset:2px}
.sn-son-pop{position:absolute;top:calc(100% + 12px);right:-8px;width:230px;z-index:1100;background:#fffdf6;color:#0a1f4d;border:2px solid #f5821f;border-radius:14px;box-shadow:0 14px 34px rgba(10,31,77,.35);padding:12px 14px;font:500 14px/1.4 'Oswald',system-ui,sans-serif}
.sn-son-pop[hidden],.sn-son-inv[hidden]{display:none}
.sn-son-pop label{display:block;font-size:13px;letter-spacing:.6px;text-transform:uppercase;color:#d7261e;margin-bottom:6px}
.sn-son-pop input[type=range]{width:100%;accent-color:#f5821f}
.sn-son-pop .sn-son-test{margin-top:8px;color:#0a1f4d;border:1px solid #f5821f;border-radius:999px;padding:5px 14px;font:500 14px 'Oswald',sans-serif;display:inline-block}
.sn-son-pop .sn-son-test:hover{background:#fff3e3}
.sn-son-inv{position:fixed;z-index:1001;top:calc(var(--sn-h,72px) + 14px);right:18px;width:min(370px,calc(100vw - 24px));background:linear-gradient(160deg,#fffdf6,#fff3e3);color:#0a1f4d;border:2px solid #f5821f;border-radius:16px;box-shadow:0 16px 38px rgba(10,31,77,.35);padding:16px 18px 16px;font-family:'Oswald',system-ui,sans-serif;animation:sn-son-in .35s ease-out both}
.sn-son-inv:before{content:"";position:absolute;top:-9px;right:58px;width:16px;height:16px;background:#fffdf6;border-left:2px solid #f5821f;border-top:2px solid #f5821f;transform:rotate(45deg)}
.sn-son-inv h2{margin:0 0 6px;font-size:20px;font-weight:700;letter-spacing:.3px;color:#0a1f4d;border:0;padding:0}
.sn-son-inv p{margin:0 0 12px;font:15px/1.45 Georgia,'Times New Roman',serif;color:#27324f}
.sn-son-inv .sn-son-act{display:flex;flex-wrap:wrap;gap:8px}
.sn-son-inv button{font:600 15px 'Oswald',sans-serif;letter-spacing:.3px;border-radius:999px;padding:9px 16px;cursor:pointer}
.sn-son-inv .oui{background:#f5821f;color:#fff;border:2px solid #f5821f}
.sn-son-inv .oui:hover{background:#d7261e;border-color:#d7261e}
.sn-son-inv .non{background:transparent;color:#0a1f4d;border:2px solid #0a1f4d}
.sn-son-inv .non:hover{background:#0a1f4d;color:#fff}
.db-son-btn{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:600 15px 'Oswald',sans-serif;border-radius:999px;padding:8px 16px;border:2px solid #f5821f;background:#fff3e3;color:#0a1f4d}
.db-son-btn:hover{background:#ffe0b8}
@keyframes sn-son-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@media (max-width:600px){.sn-son-r{display:none!important}.sn-son-b{width:34px}.sn-son{margin:0}.sn-son-inv{right:12px;left:12px;width:auto}.sn-son-inv:before{right:92px}.sn-son-pop{right:-60px}}
@media (prefers-reduced-motion:reduce){.sn-son-inv{animation:none}}
@media print{.sn-son,.sn-son-inv{display:none!important}}
`;
  document.head.appendChild(s);
}

function invitation() {
  if (document.querySelector('.sn-son-inv')) return;
  const c = document.createElement('section');
  c.className = 'sn-son-inv'; c.setAttribute('aria-label', 'Immersion sonore');
  c.innerHTML = '<h2>Une immersion dragonologique</h2><p>Enrichissez votre exploration de Dragonballogy avec des effets sonores inspirés de l’univers de Dragon Ball.</p><div class="sn-son-act"><button type="button" class="oui">Activer l’immersion sonore</button><button type="button" class="non">Continuer en silence</button></div>';
  c.querySelector('.oui').addEventListener('click', () => { c.remove(); activer(); });
  c.querySelector('.non').addEventListener('click', () => { c.remove(); ls.set(K_CHOIX, 'off'); });
  c.addEventListener('keydown', e => { if (e.key === 'Escape') c.remove(); });
  document.body.appendChild(c);
}

/* ---------- déclencheurs ---------- */
function brancher() {
  const traiter = ev => {
    if (!actif || !registre) return;
    const cible = ev.target && ev.target.closest ? ev.target : null;
    if (!cible) return;
    const direct = cible.closest('[data-sound]');
    if (direct && ev.type === 'click') jouer(direct.getAttribute('data-sound'));
    for (const d of registre.declencheurs) {
      if (d.evenement !== ev.type || !d.selecteur || !d.son) continue;
      let el = null; try { el = cible.closest(d.selecteur); } catch (e) { continue; }
      if (!el) continue;
      if (d.condition) { try { if (!el.matches(d.condition)) continue; } catch (e) { continue; } }
      if (d.apresNavigation) ss.set(K_ATTENTE, d.son);
      jouer(d.son);
    }
  };
  ['click', 'submit'].forEach(t => document.addEventListener(t, traiter, true));
  document.addEventListener('db-sound', e => { const n = typeof e.detail === 'string' ? e.detail : e.detail && e.detail.son; jouer(n); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) arreter(); });
  window.addEventListener('pagehide', arreter);
  window.addEventListener('storage', e => {
    if (e.key === K_CHOIX) { const on = e.newValue === 'on'; if (on !== actif) { if (on) activer('synchro'); else { actif = false; arreter(); majUI(); } } }
    if (e.key === K_VOL && e.newValue != null) { const v = parseFloat(e.newValue); if (!isNaN(v)) { volume = v; if (ui.curseur) ui.curseur.value = Math.round(v * 100); } }
  });
}

/* ---------- point d'entrée ---------- */
export function mountSound(bar) {
  if (montee) return; montee = true;
  const conteneur = bar && bar.querySelector('.sn-son');
  if (!conteneur) return;
  styles();
  const q = location.search.match(/[?&]sondebug=([01])/);
  if (q) ls.set(K_DEBUG, q[1]);
  debug = ls.get(K_DEBUG) === '1';
  const v = parseFloat(ls.get(K_VOL)); volume = isNaN(v) ? 0.5 : Math.min(1, Math.max(0, v));
  const choix = ls.get(K_CHOIX);
  actif = choix === 'on';

  conteneur.innerHTML = '<button type="button" class="sn-son-b"></button><button type="button" class="sn-son-r" aria-label="Régler le volume" aria-expanded="false" aria-controls="sn-son-pop" hidden>' + ICONES.reglage + '</button><div class="sn-son-pop" id="sn-son-pop" hidden><label for="sn-son-vol">Volume des effets</label><input id="sn-son-vol" type="range" min="0" max="100" step="5"><button type="button" class="sn-son-test">Tester</button></div>';
  ui = { conteneur: conteneur, bouton: conteneur.querySelector('.sn-son-b'), reglage: conteneur.querySelector('.sn-son-r'), pop: conteneur.querySelector('.sn-son-pop'), curseur: conteneur.querySelector('input') };
  ui.curseur.value = Math.round(volume * 100);
  ui.bouton.addEventListener('click', () => { document.querySelector('.sn-son-inv') && document.querySelector('.sn-son-inv').remove(); if (actif) desactiver(); else activer(); });
  ui.reglage.addEventListener('click', () => { ui.pop.hidden ? ouvrirReglage() : fermerReglage(); });
  ui.curseur.addEventListener('input', () => regler(ui.curseur.value / 100));
  conteneur.querySelector('.sn-son-test').addEventListener('click', () => { const def = registre && registre.evenements.test; if (!def || !source(def)) { bip('test'); return; } jouer('test'); });
  document.addEventListener('click', e => { if (!conteneur.contains(e.target)) fermerReglage(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerReglage(); });
  conteneur.hidden = false;
  majUI();
  brancher();

  if (actif) {
    chargerRegistre().then(() => {
      const attente = ss.get(K_ATTENTE);
      if (attente) { ss.del(K_ATTENTE); jouer(attente, { attendreGeste: true }); }
    });
  } else {
    ss.del(K_ATTENTE);
    if (choix == null) setTimeout(invitation, 1200);
  }

  window.dbSound = {
    play: nom => jouer(nom),
    stop: arreter,
    enable: () => activer(),
    disable: desactiver,
    setVolume: regler,
    isOn: () => actif,
    registre: () => registre
  };
}
