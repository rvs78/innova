# CLAUDE.md · Innova

Laboratori de prompts del treball «Innova amb IA: solucions per als sentits» (MP0061, CFGM Farmàcia FAR 1L, ISVH). Llegeix PRODUCT.md i DESIGN.md abans de canviar res.

## Regles fixes
- Web estàtica a GitHub Pages: mòduls ES, **sense build ni dependències** al client. Fonts i icones locals (CSP `default-src 'self'`).
- **Sense base de dades.** Estat a `localStorage` + fitxer `.innova.json` signat (exporta/importa). Cap seguiment del professor ni puntuació.
- **Generar prompts no fa servir IA**: tot surt de `data/sections.js` i `js/engine.js`.
- La guia IA és opcional (interruptor, activada per defecte) i passa sempre per `api/ia.js`. **Mai una clau d'API al repositori o al client.**
- Alumnat de 16-18 anys: cap dada personal ni de salut real; respecta les edats mínimes de `data/eines.js`. L'avís de privacitat (`porta()`) va abans de copiar, obrir una eina o fer servir la IA.
- Text per a l'alumne en **català**, frases curtes, termes mèdics explicats. No sortir del temari (patologies i sentits) excepte l'estructura del treball.
- Contrasenya de classe `innova`; correu `@isvh.cat`; logos ISVH i CEB i el nom de l'autor a l'entrada.

## Afegir una plantilla
1. Afegeix la tasca a la secció de `data/sections.js` (`id, titol, quan, usa, preg, eines, r, c, t, f, l, salut, seg`).
2. Les variables `{x}` han d'existir a `PREGUNTES` o al projecte.
3. `npm test` ha de quedar en verd (cap `{x}` sense omplir, puntuació ≥ 70).

## Proves
`npm test`, i revisió visual a 360, 390, 768, 1024 i 1440 px (cap desbordament horitzontal).
