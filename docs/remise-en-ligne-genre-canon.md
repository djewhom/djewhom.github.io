# Remise en ligne : Genre littéraire + Canon artistique
Retirés du menu, de l'accueil et du cursus le 29/11 (pages accessibles par URL directe, noindex). À remettre à la validation.

## ARTICLES (assets/site-nav.js)
```
    { g:'La méthode',   n:'00', t:'Le genre littéraire dicte les outils d’analyse', u:'/Article-Genre-Litteraire/', p:'/article-genre-litteraire/', comments:false },
    { g:'La méthode',   n:'15', t:'Le canon artistique : Toriyama est-il le garant du canon Z ?', u:'/Article-Canon-Artistique/', p:'/article-canon-artistique/', comments:false },
```

## Cartes accueil (groupe méthode, index.html)
```html
<article class="db-article" data-article="00" data-category="method"><a class="db-art-image" href="/Article-Genre-Litteraire/" tabindex="-1" aria-hidden="true"><span class="db-art-number">00</span></a><div class="db-art-content"><p class="db-tag">Introduction</p><h3><a href="/Article-Genre-Litteraire/">Le genre littéraire dicte les outils d’analyse</a></h3><p class="db-description">Pourquoi choisir ses outils avant de les utiliser : on n’explique pas les dames avec les règles des échecs, ni Dragon Ball avec celles d’un autre manga.</p><div class="db-art-footer"><a class="db-read" href="/Article-Genre-Litteraire/">Lire le dossier <span aria-hidden="true">↗</span></a><button class="db-save" type="button" data-save="00" aria-label="Ajouter Le genre littéraire dicte les outils d’analyse à mes favoris" aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><span>Favori</span></button></div></div></article>
<article class="db-article" data-article="15" data-category="method"><a class="db-art-image" href="/Article-Canon-Artistique/" tabindex="-1" aria-hidden="true"><img src="/Article-Canon-Artistique/images/evolution-registres.svg" alt="" loading="lazy" decoding="async"><span class="db-art-number">15</span></a><div class="db-art-content"><p class="db-tag">Registres narratifs</p><h3><a href="/Article-Canon-Artistique/">Le canon artistique</a></h3><p class="db-description">Toriyama est-il le garant du canon Z ? Quand la fidélité à une œuvre ne se confond plus avec la fidélité à son auteur.</p><div class="db-art-footer"><a class="db-read" href="/Article-Canon-Artistique/">Lire le dossier <span aria-hidden="true">↗</span></a><button class="db-save" type="button" data-save="15" aria-label="Ajouter Le canon artistique à mes favoris" aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><span>Favori</span></button></div></div></article>
```

## Cursus (cursus.html)
- Phrase d'intro : « Point de départ : <a href="/Article-Genre-Litteraire/">Le genre littéraire dicte les outils d'analyse</a>. »
- Module 03 : `<li><a href="/Article-Canon-Artistique/">Le canon artistique</a></li>`
