/* Bloc « Cette semaine » de l'accueil. Contenu : /assets/cette-semaine.json (aucun code à modifier). */
(function () {
  var box = document.getElementById('db-cette-semaine');
  if (!box) return;
  var DISCORD = 'https://discord.gg/JxMAuBbpQ'; /* même lien que var DISCORD de site-nav.js */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] !== '' && attrs[k] != null) n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function stat(n, label) { return [el('b', {}, [String(n)]), ' ' + label]; }
  fetch('/assets/cette-semaine.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var nbDossiers = new Set([].map.call(document.querySelectorAll('.db-article[data-article]'), function (a) { return a.getAttribute('data-article'); })).size;
    var statsP = el('p', { class: 'db-week-stats' });
    function renderStats(planches) {
      var parts = [[nbDossiers, 'dossiers']];
      if (planches) parts.push([planches, 'planches référencées']);
      parts.push([d.modules_cursus || 6, 'modules de cursus']);
      statsP.textContent = '';
      parts.forEach(function (p, i) { if (i) statsP.appendChild(document.createTextNode(' · ')); stat(p[0], p[1]).forEach(function (x) { statsP.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); }); });
    }
    renderStats(0);
    var head = el('div', { class: 'db-week-head' }, [
      el('h2', { id: 'db-week-title' }, [el('span', {}, [d.semaine || '']), 'Cette semaine sur Dragonballogy']),
      statsP
    ]);
    var grid = el('div', { class: 'db-week-grid' });
    var u = d.une || {};
    if (u.titre) grid.appendChild(el('a', { class: 'db-week-card db-week-une', href: u.url }, [
      u.image ? el('img', { src: u.image, alt: '', loading: 'lazy', decoding: 'async', width: '1200', height: '630' }) : null,
      el('div', { class: 'db-week-une-body' }, [el('span', { class: 'db-week-tag' }, [u.etiquette || 'À la une']), el('strong', {}, [u.titre]), u.accroche ? el('p', {}, [u.accroche]) : null, el('em', {}, ['Lire le dossier →'])])
    ]));
    var q = d.question || {};
    if (q.texte) grid.appendChild(el('div', { class: 'db-week-card db-week-q' }, [
      el('span', { class: 'db-week-tag' }, [q.etiquette || 'La question du moment']), el('p', {}, [q.texte]),
      el('div', { class: 'db-week-actions' }, [
        el('a', { class: 'db-week-discord', href: DISCORD, target: '_blank', rel: 'noopener', 'data-sound': 'discord' }, [q.libelle_discord || 'En débattre sur Discord']),
        q.lien_dossier ? el('a', { class: 'db-week-relire', href: q.lien_dossier }, [q.libelle_dossier || 'Relire']) : null
      ])
    ]));
    var e = d.encart || {};
    if (e.titre) grid.appendChild(el('a', { class: 'db-week-card db-week-encart', href: e.url }, [
      e.image ? el('img', { src: e.image, alt: '', loading: 'lazy', decoding: 'async' }) : null,
      el('span', {}, [el('span', { class: 'db-week-tag' }, [e.etiquette || '']), el('strong', {}, [e.titre]), el('small', {}, [e.texte || ''])])
    ]));
    box.appendChild(head); box.appendChild(grid); box.hidden = false;
    /* planches référencées : comptées dans la banque manga, affichées seulement si le chiffre est disponible */
    fetch('/docs/banque-manga.json').then(function (r) { return r.json(); }).then(function (b) { renderStats((b.entries || []).length); }).catch(function () {});
  }).catch(function () { box.remove(); });
})();
