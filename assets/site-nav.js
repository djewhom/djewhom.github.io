/* ══════════════════════════════════════════════════════════════
   Dragonballogie — navigation commune à tout le site
   Une seule ligne à mettre dans chaque page :
     <script src="/assets/site-nav.js" defer></script>
   Ajoute : la barre du haut (Accueil, Articles, Cursus, Fan art),
   la barre de progression de lecture, le bouton « Haut de page »
   et, en bas des articles, « Article précédent / suivant ».
   Pour ajouter un article : une ligne dans ARTICLES ci-dessous.
   ══════════════════════════════════════════════════════════════ */
(function(){
  if (window.__dbNav) return; window.__dbNav = true;

  /* Lien d'invitation Discord (à remplacer ici seulement) */
  var DISCORD = 'https://discord.gg/JxMAuBbpQ';

  var ARTICLES = [
    { g:"La méthode", n:'00', t:"Le genre littéraire dicte les outils d’analyse", u:'/Article-Genre-Litteraire/', p:'/article-genre-litteraire/', comments:false },
    { g:'La méthode',   n:'01', t:'Les 3 cercles de lecture',                u:'/Les-3-cercles-de-lectures/article-3cercles_7.html', p:'/les-3-cercles-de-lectures/' },
    { g:'La méthode',   n:'02', t:"Qu'est-ce qu'un retcon ?",               u:'/Article-Retcon/article-retcon.html',              p:'/article-retcon/' },
    { g:'La méthode',   n:'14', t:'Dragon Ball : faut-il vraiment tout relier entre les arcs ?', u:'/Article-Lecture-Fluide/', p:'/article-lecture-fluide/', comments:false },
    { g:"La méthode", n:'16', t:"Les personnages de Dragon Ball peuvent-ils se tromper ?", u:'/Article-Feats-Statements/', p:'/article-feats-statements/', comments:false },
    { g:"La méthode", n:'17', t:"Le canon artistique", u:'/Article-Canon-Artistique/', p:'/article-canon-artistique/', comments:false },
    { g:'Les analyses', n:'03', t:'Dragon Ball : trois fins réussies et une quatrième avortée ?', u:'/La-vraie-fin-de-DB/',                             p:'/la-vraie-fin-de-db/' },
    { g:'Les analyses', n:'04', t:"L'énigme C-16",                          u:'/article-c16.html',                                p:'/article-c16.html' },
    { g:'Les analyses', n:'15', t:'Le mystère des quatre timelines', u:'/article-timelines-v3.html', p:'/article-timelines-v3.html', comments:false },
    { g:'Les analyses', n:'05', t:'Goku pouvait-il vraiment battre Gros Buu ?',                  u:'/Goku-SSJ3-vs-gros-Buu/',                          p:'/goku-ssj3-vs-gros-buu/' },
    { g:'Les analyses', n:'06', t:'Pourquoi Ultra Buu existe-t-il ?',       u:'/Pourquoi-Ultra-Buu-existe-t-il-/',                p:'/pourquoi-ultra-buu-existe-t-il-/' },
    { g:'Les analyses', n:'07', t:'Super Buu vs Kid Buu',                   u:'/Super-Buu-vs-Kid-Buu/article-superbuu-vs-kidbuu.html', p:'/super-buu-vs-kid-buu/' },
    { g:'Les analyses', n:'08', t:'Super Saiyan : de la légende aux paliers de puissance', u:'/Article-Super-Saiyan/', p:'/article-super-saiyan/' },
    { g:'Les analyses', n:'11', t:'Gotenks SSJ3 vs Super Buu : quand la narration dicte le rapport de force', u:'/Article-Gotenks-SSJ3/', p:'/article-gotenks-ssj3/', comments:false },
    { g:'Les analyses', n:'12', t:'De Gros Buu à Super Buu : anatomie d\'un antagoniste en cours d\'écriture', u:'/Article-Gros-Buu-Super-Buu/', p:'/article-gros-buu-super-buu/', comments:false },
    { g:"Les analyses", n:'18', t:"Pourquoi Shin est-il si frauduleux ?", u:'/shin-apercu-v2/', p:'/shin-apercu-v2/', comments:false },
    { g:'Boosts magiques / Nerfs magiques', n:'09', t:'Le miracle du Shin Kikoho', u:'/Article-Shin-Kikoho/', p:'/article-shin-kikoho/', comments:false },
    { g:'Boosts magiques / Nerfs magiques', n:'10', t:'C-16 : une puissance de circonstance', u:'/Article-C16-Etreinte/', p:'/article-c16-etreinte/', comments:false },
    { g:'Boosts magiques / Nerfs magiques', n:'13', t:'Le commando Ginyu : de la singularité au nerf magique', u:'/Article-Commando-Ginyu/', p:'/article-commando-ginyu/', comments:false }
  ];

  var chemin = location.pathname.toLowerCase();
  var accueil = chemin === '/' || chemin === '/index.html';
  var ici = -1;
  ARTICLES.forEach(function(a, i){ if (chemin.indexOf(a.p) === 0) ici = i; });
  var page = accueil ? 'accueil' : chemin.indexOf('/cursus') === 0 ? 'cursus' : chemin.indexOf('/fanart') === 0 ? 'fanart' : chemin === '/contact.html' ? 'contact' : ici >= 0 ? 'article' : 'autre';

  window.__dbArticles = ARTICLES.map(function(a){return {n:a.n,t:a.t,u:a.u};});
  /* ---------- styles ---------- */
  var css = `
@import url('https://fonts.googleapis.com/css2?family=Kaushan+Script&family=Oswald:wght@500;600;700&display=swap');
:root{--sn-h:72px;--sn-bleu:#0a1f4d;--sn-bleu2:#12357a;--sn-orange:#f5821f;--sn-or:#ffc531;--sn-rouge:#d7261e}
html{scroll-padding-top:calc(var(--sn-h) + 16px)}
/* anciennes barres de chaque article : remplacées par la barre commune */
body > .topnav, body > nav.topnav, body > header.topbar, body > header.site-header, body > header.masthead{display:none!important}
.sn-bar{position:sticky;top:0;z-index:1000;height:var(--sn-h);background:linear-gradient(90deg,#16602f 0%,#145a30 22%,#137063 38%,#12508a 58%,#0f2f6e 80%,#0a1f4d 100%);border-bottom:3px solid var(--sn-orange);border-image:linear-gradient(90deg,#f5821f,#ffc531) 1;box-shadow:0 4px 16px rgba(10,31,77,.25);font-family:'Oswald',system-ui,sans-serif}
.sn-in{max-width:none;margin:0;height:100%;padding:0 18px 0 0;display:flex;align-items:center;gap:8px}
.sn-logo{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700;font-size:19px;letter-spacing:1.5px;margin-right:auto;white-space:nowrap}
.sn-logo svg{width:30px;height:30px;flex:none}
.sn-logo img{display:block;height:calc(var(--sn-h) - 6px);width:auto;max-width:none;-webkit-mask-image:linear-gradient(90deg,#000 78%,transparent);mask-image:linear-gradient(90deg,#000 78%,transparent)}
.sn-lien,.sn-btn,.sn-account-mobile{font-family:'Kaushan Script','Oswald',cursive!important;letter-spacing:0!important;text-shadow:0 1px 2px rgba(0,0,0,.35);white-space:nowrap;font-size:16px!important}
.sn-logo b{color:var(--sn-or);font-weight:700}
.sn-liens{display:flex;align-items:center;gap:4px}
.sn-lien,.sn-btn{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 14px;border-radius:999px;color:#fff;text-decoration:none;font-size:15.5px;font-weight:500;letter-spacing:.3px;background:transparent;border:0;cursor:pointer;font-family:inherit;transition:background .15s,color .15s}
.sn-lien svg,.sn-btn svg{width:17px;height:17px;flex:none}
.sn-lien:hover,.sn-btn:hover,.sn-btn[aria-expanded=true]{background:rgba(255,255,255,.12)}
.sn-lien.actif{background:var(--sn-orange);color:#fff}
.sn-lien.sn-discord{background:transparent;border:1px solid #7186b7;margin-left:6px;font-size:14px}
.sn-lien.sn-discord:hover{background:#4752c4}.sn-account-mobile{display:none}.sn-lien.sn-academy-link{background:#ffc531;color:#0a1f4d;font-weight:600}.sn-lien.sn-academy-link:hover{background:#ffe08a}
.sn-num svg{width:18px;height:18px}
.sn-lien:focus-visible,.sn-btn:focus-visible,.sn-haut:focus-visible,.sn-panneau a:focus-visible{outline:3px solid var(--sn-or);outline-offset:2px}
.sn-panneau{position:absolute;top:calc(var(--sn-h) + 3px);right:18px;width:min(420px,calc(100vw - 24px));background:#fff;border:3px solid var(--sn-orange);border-top:0;border-radius:0 0 16px 16px;box-shadow:0 18px 40px rgba(10,31,77,.3);padding:10px 12px 14px;display:none;max-height:calc(100vh - var(--sn-h) - 20px);overflow:auto}
.sn-panneau.ouvert{display:block}
.sn-g{font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--sn-rouge);margin:10px 6px 4px}
.sn-art{display:flex;align-items:center;gap:12px;padding:8px 8px;border-radius:10px;color:var(--sn-bleu);text-decoration:none;font-size:16px;line-height:1.25}
.sn-art:hover{background:#fff3e3}
.sn-art.actif{background:#fff3e3;outline:2px solid var(--sn-orange)}
.sn-art small{display:block;font-size:11.5px;color:var(--sn-rouge);font-weight:500;letter-spacing:.4px}
.sn-num{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:700;color:var(--sn-rouge);background:radial-gradient(circle at 35% 30%,#ffe08a 0,var(--sn-or) 25%,var(--sn-orange) 75%);box-shadow:inset -3px -4px 6px rgba(160,60,0,.3)}
.sn-mob{display:none}
.sn-extra{display:none}
.sn-prog{position:absolute;left:0;bottom:-3px;height:3px;width:0;background:var(--sn-or);transition:width .1s linear}
.sn-haut{position:fixed;right:20px;bottom:22px;z-index:999;width:56px;height:56px;border-radius:50%;border:3px solid var(--sn-bleu);cursor:pointer;display:grid;place-items:center;color:var(--sn-bleu);background:radial-gradient(circle at 35% 30%,#ffe08a 0,var(--sn-or) 30%,var(--sn-orange) 78%);box-shadow:0 8px 22px rgba(10,31,77,.35);opacity:0;transform:translateY(14px) scale(.9);pointer-events:none;transition:opacity .25s,transform .25s}
.sn-haut.visible{opacity:1;transform:none;pointer-events:auto}
.sn-haut:hover{transform:translateY(-3px)}
.sn-haut svg{width:24px;height:24px}
.sn-haut span{position:absolute;bottom:-20px;font:600 11px 'Oswald',sans-serif;letter-spacing:.5px;color:var(--sn-bleu);background:rgba(255,255,255,.9);padding:0 6px;border-radius:6px}
.sn-suite{max-width:780px;margin:56px auto 40px;padding:0 20px;font-family:'Oswald',system-ui,sans-serif;position:relative;z-index:2}
.sn-suite h2{font-size:15px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--sn-rouge);margin:0 0 12px;border:0;padding:0}
.sn-suite .sn-grille{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sn-carte{display:block;padding:16px 18px;border-radius:14px;background:#fff;border:2px solid var(--sn-orange);color:var(--sn-bleu);text-decoration:none;font-size:18px;line-height:1.25;box-shadow:0 6px 18px rgba(10,31,77,.1);transition:transform .15s}
.sn-carte:hover{transform:translateY(-2px)}
.sn-carte small{display:block;font-size:12.5px;color:var(--sn-rouge);letter-spacing:.5px;margin-bottom:4px}
.sn-carte.suiv{text-align:right}
.sn-sommaire{display:block;text-align:center;margin-top:12px;padding:13px;border-radius:999px;background:var(--sn-bleu);color:#fff;text-decoration:none;font-size:16px;letter-spacing:.5px}
.sn-sommaire:hover{background:var(--sn-bleu2)}
/* les marges illustrées et barres collantes des articles passent sous la barre */
.rail .fil{top:calc(var(--sn-h) + 22px)!important}
.mfil{top:calc(var(--sn-h) + 3px)!important}
/* paliers de compaction : la navigation horizontale reste affichée tant que la largeur le permet */
@media (max-width:1400px){
  .sn-logo img{height:50px}
  .sn-lien,.sn-btn{padding:0 9px;gap:5px}
  .sn-lien.sn-discord{margin-left:2px}
  .sn-liens{gap:2px}
}
@media (max-width:1230px){
  .sn-lien svg,.sn-btn svg:not(:last-child){display:none}
  .sn-logo img{height:46px}
  .sn-in{gap:6px}
}
@media (max-width:1100px){
  .sn-liens{display:none}
  .sn-mob{display:inline-flex;padding:0 9px}
  .sn-account-mobile{display:inline-flex;font-size:14px;padding:0 9px;color:#ffc531;text-decoration:none;white-space:nowrap}
  .sn-in{padding:0 10px;gap:4px}
  .sn-extra{display:block}
  :root{--sn-h:56px}
  .sn-logo img{height:38px}
  .sn-bar{background:linear-gradient(90deg,#16602f 0,#145a30 190px,#137063 250px,#12508a 330px,#0a1f4d 100%)}
  .sn-panneau{right:8px;left:auto;width:min(420px,calc(100vw - 16px))}
}
@media (max-width:700px){
  .sn-panneau{left:8px;right:8px;width:auto}
}
@media (max-width:1180px){
  .sn-suite .sn-grille{grid-template-columns:1fr}
  .sn-carte.suiv{text-align:left}
  .sn-haut{right:14px;bottom:16px;width:50px;height:50px}
}
@media (max-width:360px){:root{--sn-h:50px}.sn-logo img{height:32px}.sn-account-mobile{font-size:12px;padding:0 4px}.sn-btn.sn-mob{font-size:13px;padding:0 5px}}
@media (prefers-reduced-motion:reduce){.sn-haut,.sn-carte,.sn-prog{transition:none}}
@media print{.sn-bar,.sn-haut,.sn-suite{display:none!important}}
`;
  /* icône d'appli et installation sur l'écran d'accueil, sur toutes les pages */
  [['manifest','/manifest.webmanifest'],['icon','/favicon.png'],['apple-touch-icon','/assets/apple-touch-icon.png']].forEach(function(l){
    if (!document.querySelector('link[rel="' + l[0] + '"]')){ var e = document.createElement('link'); e.rel = l[0]; e.href = l[1]; document.head.appendChild(e); }
  });
  if (!document.querySelector('meta[name=theme-color]')){ var tc = document.createElement('meta'); tc.name = 'theme-color'; tc.content = '#0a1f4d'; document.head.appendChild(tc); }
  if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('/sw.js'); } catch(e){} }

  var st = document.createElement('style'); st.id = 'sn-style'; st.textContent = css;
  document.head.appendChild(st);

  /* ---------- icônes ---------- */
  var IC = {
    boule:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#f5821f" stroke="#ffc531" stroke-width="3"/><circle cx="23" cy="22" r="7" fill="#ffe08a" opacity=".8"/><path d="M32 20l3.4 7.6 8.2.7-6.2 5.4 1.9 8L32 37.4l-7.3 4.3 1.9-8-6.2-5.4 8.2-.7z" fill="#d7261e"/></svg>',
    maison:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    livre:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/></svg>',
    chapeau:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
    pinceau:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4l6 6-9 9H5v-6z"/><path d="M12 6l6 6"/></svg>',
    fleche:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    discord:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.3 5.3A16.8 16.8 0 0015.2 4l-.5 1a15.6 15.6 0 00-5.4 0l-.5-1a16.8 16.8 0 00-4.1 1.3C2.1 9.2 1.4 13 1.7 16.7a17 17 0 005.1 2.6l1.1-1.7a10.9 10.9 0 01-1.7-.8l.4-.3a12 12 0 0010.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a17 17 0 005.1-2.6c.4-4.3-.7-8-3-11.4zM8.7 14.4c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    haut:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>'
  };

  function lienArticle(a, i){
    return '<a class="sn-art' + (i === ici ? ' actif' : '') + '" href="' + a.u + '"' + (i === ici ? ' aria-current="page"' : '') + '><span class="sn-num">' + a.n + '</span><span>' + (i === ici ? '<small>Vous lisez</small>' : '') + a.t + '</span></a>';
  }
  var listeHTML = '', groupe = '';
  ARTICLES.forEach(function(a, i){
    if (a.g !== groupe){ groupe = a.g; listeHTML += '<div class="sn-g">' + groupe + '</div>'; }
    listeHTML += lienArticle(a, i);
  });

  /* ---------- barre du haut ---------- */
  var bar = document.createElement('header');
  bar.className = 'sn-bar';
  bar.innerHTML =
    '<div class="sn-in">' +
      '<a class="sn-logo" href="/" aria-label="Dragonballogie, accueil"><img src="/assets/logo-dragon.webp?v=1" alt="Dragonballogie" width="927" height="180"></a>' +
      '<nav class="sn-liens" aria-label="Navigation du site">' +
        '<a class="sn-lien' + (accueil ? ' actif' : '') + '" href="/">' + IC.maison + 'Accueil</a>' +
        '<a class="sn-lien" href="/#exploration">Univers</a>' +
        '<button class="sn-btn" type="button" aria-expanded="false" aria-controls="sn-panneau">' + IC.livre + 'Articles' + IC.fleche + '</button>' +
        '<a class="sn-lien' + (page === 'cursus' ? ' actif' : '') + '" href="/cursus.html">' + IC.chapeau + 'Cursus</a>' +
        '<a class="sn-lien' + (page === 'fanart' ? ' actif' : '') + '" href="/fanart.html">' + IC.pinceau + 'Fan art</a>' +
        '<a class="sn-lien sn-academy-link" href="/compte.html">Mon académie</a>' +
        '<a class="sn-lien' + (page === 'contact' ? ' actif' : '') + '" href="/contact.html">Contact</a>' +
        '<a class="sn-lien sn-discord" href="' + DISCORD + '" target="_blank" rel="noopener">' + IC.discord + 'Discord</a>' +
      '</nav>' +
      '<div class="sn-son" hidden></div>' +
      '<a class="sn-account-mobile" href="/compte.html">Académie</a>' +
      '<button class="sn-btn sn-mob" type="button" aria-expanded="false" aria-controls="sn-panneau">' + IC.menu + 'Menu</button>' +
    '</div>' +
    '<div class="sn-panneau" id="sn-panneau">' +
      '<div class="sn-extra">' +
        '<a class="sn-art" href="/"><span class="sn-num">' + '⌂' + '</span><span>Accueil</span></a>' +
        '<a class="sn-art" href="/#exploration"><span class="sn-num">◎</span><span>Explorer les univers</span></a>' +
        '<a class="sn-art" href="/cursus.html"><span class="sn-num">✦</span><span>Cursus</span></a>' +
        '<a class="sn-art" href="/fanart.html"><span class="sn-num">✎</span><span>Fan art</span></a>' +
        '<a class="sn-art" href="/contact.html"><span class="sn-num">✉</span><span>Contact</span></a>' +
        '<a class="sn-art" href="/compte.html"><span class="sn-num">★</span><span>Mon académie</span></a>' +
        '<a class="sn-art" href="' + DISCORD + '" target="_blank" rel="noopener"><span class="sn-num" style="background:#5865F2;color:#fff;box-shadow:none">' + IC.discord + '</span><span>Rejoindre le Discord</span></a>' +
      '</div>' +
      listeHTML +
    '</div>' +
    (page === 'article' ? '<div class="sn-prog" aria-hidden="true"></div>' : '');
  document.body.insertBefore(bar, document.body.firstChild);
  /* Traduction des pages publiques uniquement, chargée à la demande. */
  if (accueil || page === 'article' || page === 'cursus' || page === 'fanart') {
    var lang = document.createElement('details');
    lang.className = 'db-language-switcher notranslate';
    lang.setAttribute('translate','no');
    lang.innerHTML = '<summary aria-label="Choisir la langue / Choose language">🌐 <span>FR</span> ▾</summary><div class="db-language-panel"><strong>Langue / Language</strong><div class="db-gt"></div><p>Automatic translation · Traduction automatique</p><a class="db-translate-fallback" href="https://translate.google.com/translate?sl=fr&tl=en&u='+encodeURIComponent(location.origin+location.pathname)+'" target="_blank" rel="noopener noreferrer">English — Google Translate ↗</a></div>';
    bar.querySelector('.sn-in').appendChild(lang);
    var ls=document.createElement('style');ls.textContent='.db-language-switcher{position:relative;flex:none;color:#f8d783;font:600 14px system-ui,sans-serif}.db-language-switcher summary{cursor:pointer;list-style:none;padding:7px 8px;white-space:nowrap;border:1px solid #c99a4277;border-radius:8px}.db-language-switcher summary::-webkit-details-marker{display:none}.db-language-panel{position:absolute;right:0;top:calc(100% + 8px);width:228px;padding:14px;background:#fffdf6;color:#102f58;border:1px solid #c99a42;border-radius:10px;box-shadow:0 6px 25px #0005;font:14px/1.5 system-ui,sans-serif;z-index:1100}.db-language-panel p{font-size:11px;color:#596577;margin:12px 0 5px}.db-language-panel a{color:#174780;font-size:12px}.db-language-panel .db-gt{margin-top:10px}.db-language-panel select{max-width:100%;width:100%;padding:7px}.db-language-switcher summary:focus-visible{outline:2px solid #ffd477}@media(max-width:1100px){.sn-in .sn-liens{display:none}.sn-in .sn-mob{display:inline-flex}.sn-in .sn-account-mobile{display:inline-flex;color:#ffc531;font-size:13px;text-decoration:none}}@media(max-width:390px){.db-language-switcher summary{padding:5px;font-size:12px}.sn-in .sn-account-mobile{display:none}.sn-in{padding-inline:8px;gap:4px}}';document.head.appendChild(ls);
    var loaded=false;
    lang.addEventListener('toggle',function(){
      if(!lang.open || loaded)return;loaded=true;
      window.gtranslateSettings={default_language:'fr',native_language_names:true,detect_browser_language:false,languages:['fr','en','es','pt','ja','de','it','pl'],wrapper_selector:'.db-gt',flag_style:'2d',alt_flags:{pt:'brazil'}};
      var script=document.createElement('script');script.src='https://cdn.gtranslate.net/widgets/latest/dropdown.js';script.async=true;script.onerror=function(){loaded=false;script.remove();};document.head.appendChild(script);
    });
    document.addEventListener('click',function(e){if(!lang.contains(e.target))lang.open=false;});
  }

  /* si la page a une marge autour du body, la barre la compense pour rester bord à bord */
  var cs = getComputedStyle(document.body);
  ['Top','Left','Right'].forEach(function(c){ var v = parseFloat(cs['margin' + c]) + parseFloat(cs['padding' + c]); if (v) bar.style['margin' + c] = (-v) + 'px'; });

  var panneau = bar.querySelector('.sn-panneau');
  var boutons = bar.querySelectorAll('.sn-btn');
  function basculer(ouvrir){
    panneau.classList.toggle('ouvert', ouvrir);
    boutons.forEach(function(b){ b.setAttribute('aria-expanded', ouvrir ? 'true' : 'false'); });
  }
  boutons.forEach(function(b){
    b.addEventListener('click', function(e){ e.stopPropagation(); basculer(!panneau.classList.contains('ouvert')); });
  });
  document.addEventListener('click', function(e){ if (!bar.contains(e.target)) basculer(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') basculer(false); });

  /* ---------- haut de page + progression ---------- */
  var haut = document.createElement('button');
  haut.className = 'sn-haut'; haut.type = 'button';
  haut.setAttribute('aria-label', 'Revenir en haut de la page');
  haut.innerHTML = IC.haut + '<span>Haut</span>';
  haut.addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(haut);
  var prog = bar.querySelector('.sn-prog');
  function surDefilement(){
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    haut.classList.toggle('visible', y > 600);
    if (prog) prog.style.width = (max > 0 ? Math.min(100, y / max * 100) : 0) + '%';
  }
  window.addEventListener('scroll', surDefilement, { passive: true });
  surDefilement();

  /* ---------- en bas des articles : précédent / suivant ---------- */
  if (page === 'article'){
    var prec = ARTICLES[ici - 1], suiv = ARTICLES[ici + 1];
    var bloc = document.createElement('nav');
    bloc.className = 'sn-suite'; bloc.setAttribute('aria-label', 'Continuer la lecture');
    bloc.innerHTML = '<h2>Continuer la lecture</h2><div class="sn-grille">' +
      (prec ? '<a class="sn-carte" href="' + prec.u + '"><small>← Article précédent</small>' + prec.t + '</a>' : '<span></span>') +
      (suiv ? '<a class="sn-carte suiv" href="' + suiv.u + '"><small>Article suivant →</small>' + suiv.t + '</a>' : '<span></span>') +
      '</div><a class="sn-sommaire" href="/#sommaire">Retour au sommaire de tous les articles</a>';
    var pied = document.querySelector('body > footer, main footer, footer');
    var conteneur = pied && pied.closest('main') ? pied.closest('main') : null;
    if (conteneur) conteneur.parentNode.insertBefore(bloc, conteneur.nextSibling);
    else if (pied) pied.parentNode.insertBefore(bloc, pied);
    else document.body.insertBefore(bloc, haut);
  }
  /* ---------- commentaires et activité communautaire ---------- */
  if ((page === 'article' && ARTICLES[ici].comments !== false) || accueil) {
    var activitySlot = accueil && document.getElementById('db-activity');
    var communityRoot = document.createElement('section');
    if (page === 'article') {communityRoot.id='commentaires';bloc.parentNode.insertBefore(communityRoot, bloc);}
    else if(activitySlot){activitySlot.replaceChildren(communityRoot);}
    else { var anchor = document.querySelector('.dbz-cta, body > footer'); if(anchor) anchor.parentNode.insertBefore(communityRoot,anchor); else document.body.appendChild(communityRoot); }
    import('/assets/comments.js?v=6').then(function(m){
      if(page === 'article') return m.mountComments(communityRoot,ARTICLES[ici]);
      return m.mountActivity(communityRoot,ARTICLES);
    }).catch(function(){communityRoot.textContent='Espace communautaire temporairement indisponible.';});
  }
  if(page === 'article') import('/assets/study.js?v=1').then(function(m){m.mountStudy(ARTICLES[ici]);}).catch(function(e){console.warn('Atelier indisponible',e);});
  if(accueil) import('/assets/study.js?v=1').then(function(m){m.mountStudyHome();}).catch(function(){});
  if(page === 'article') import('/assets/image-viewer.js?v=2').then(function(m){m.mountImageViewer();}).catch(function(e){console.warn('Visionneuse indisponible',e);});
  if(page === 'article') import('/assets/carnet.js?v=10').then(function(m){m.mountReadingTools(ARTICLES[ici],bar);}).catch(function(){import('/assets/magazine.js?v=6').then(function(m){m.mountReadingTools(ARTICLES[ici],bar);}).catch(function(){});});
  if(accueil) import('/assets/carnet.js?v=10').then(function(m){m.mountHomeNotebook();}).catch(function(){});
  import('/assets/univers.js?v=12').then(function(m){m.mountUnivers(page,ici>=0?ARTICLES[ici]:null);}).catch(function(){});
  /* immersion sonore facultative : désactivée par défaut, voir /assets/audio/README.md */
  import('/assets/audio-manager.js?v=3').then(function(m){m.mountSound(bar);}).catch(function(){});

  /* Clarity: consentement facultatif, pages publiques uniquement. */
  (function(){
    if(!(accueil || page==='article' || page==='cursus' || page==='fanart' || chemin==='/univers.html' || chemin==='/article-lecture-fluide/' || chemin==='/article-lecture-fluide/index.html'))return;
    if(/(?:access_token|refresh_token|code|token)=/i.test(location.search+location.hash))return;
    var key='db-clarity-consent-v1', loaded=false, choice=null;
    try{var saved=JSON.parse(localStorage.getItem(key)||'null');if(saved && Date.now()-saved.time<15552000000)choice=saved.choice;}catch(e){}
    document.documentElement.setAttribute('data-clarity-mask','true');
    function start(){
      if(loaded)return;loaded=true;
      window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
      window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
      var t=document.createElement('script');t.async=true;t.src='https://www.clarity.ms/tag/zjpd7ieuuq';document.head.appendChild(t);
    }
    var style=document.createElement('style');style.textContent='#db-privacy-panel{position:fixed;bottom:16px;left:16px;right:16px;max-width:560px;z-index:20000;background:#fffdf6;color:#102f58;border:1px solid #c99a42;border-radius:12px;padding:18px;box-shadow:0 6px 30px #0005;font:15px/1.5 system-ui,sans-serif}#db-privacy-panel[hidden]{display:none}#db-privacy-panel p{margin:8px 0}#db-privacy-panel button,#db-privacy-open{font:inherit;cursor:pointer;border:1px solid #9a7a3d;border-radius:7px;background:#102f58;color:white;padding:9px 14px}#db-privacy-panel .db-privacy-actions{display:flex;flex-wrap:wrap;gap:8px}#db-privacy-open{display:block;margin:10px auto;font-size:12px}#db-privacy-panel a{color:#174780}';document.head.appendChild(style);
    var panel=document.createElement('section');panel.id='db-privacy-panel';panel.setAttribute('aria-label','Préférences de confidentialité');panel.hidden=choice!==null;panel.innerHTML='<strong>Mesure d’audience facultative</strong><p>Avec votre accord, Microsoft Clarity analyse les clics, le défilement et enregistre les interactions de navigation pour améliorer DragonBallogy. Des données techniques de navigation sont transmises à Microsoft. Aucun usage publicitaire autorisé. Vous pouvez refuser sans restriction et modifier votre choix à tout moment.</p><p><a href="https://privacy.microsoft.com/fr-fr/privacystatement" target="_blank" rel="noopener noreferrer">Confidentialité Microsoft</a></p><div class="db-privacy-actions"><button type="button" data-choice="yes">Accepter</button><button type="button" data-choice="no">Refuser</button></div>';
    document.body.appendChild(panel);
    var settings=document.createElement('button');settings.id='db-privacy-open';settings.type='button';settings.textContent='Préférences de confidentialité';settings.addEventListener('click',function(){panel.hidden=!panel.hidden;if(!panel.hidden)panel.querySelector('button').focus();});var footer=document.querySelector('body > footer, footer');(footer||document.body).appendChild(settings);
    panel.addEventListener('click',function(e){var b=e.target.closest('button[data-choice]');if(!b)return;var next=b.dataset.choice;try{localStorage.setItem(key,JSON.stringify({choice:next,time:Date.now()}));}catch(err){}choice=next;panel.hidden=true;if(next==='yes')start();else if(loaded){window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});location.reload();}});
    if(choice==='yes')start();
  })();

  /* ---------- statistiques GoatCounter : lectures complètes + clics Discord ---------- */
  function compter(nom, titre){
    var essais = 0;
    (function go(){
      if (window.goatcounter && window.goatcounter.count){ window.goatcounter.count({ path: nom + ':' + location.pathname, title: titre + ' — ' + document.title, event: true }); }
      else if (essais++ < 20) setTimeout(go, 500);
    })();
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="discord.gg"]');
    if (a) compter('clic-discord', 'Clic Discord');
  });
  if (page === 'article'){
    var debut = Date.now(), dejaLu = false;
    function verifierFin(){
      if (dejaLu) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var part = max > 0 ? window.scrollY / max : 1;
      /* fin atteinte = 85 % de la page défilée, après au moins 90 secondes sur la page */
      if (part >= 0.85 && Date.now() - debut > 90000){ dejaLu = true; compter('lecture-complete', 'Lecture complète'); try{ import('/assets/progress.js?v=1').then(function(m){ m.award('read', location.pathname); }); }catch(e){} }
    }
    window.addEventListener('scroll', verifierFin, { passive: true });
  }
})();
