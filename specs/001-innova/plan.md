# 001 · Pla

- **Client:** `index.html` + mòduls ES (`js/`), dades en fitxers pla (`data/`). Rutes amb hash: `#/`, `#/s/<secció>`, `#/s/<secció>/<tasca>?p=<prompt>`, `#/biblioteca`, `#/eines`, `#/compara`, `#/compte/<pestanya>`.
- **Motor:** blocs RCTFL → adaptador per eina (`md`, `xml` Claude, `gemini`, `cerca`, `notebook`, plantilles visuals d'imatge i vídeo) → avaluació local.
- **Estat:** `localStorage` per correu; exportació `.innova.json` amb signatura HMAC-SHA256 (detecta modificacions, no és seguretat forta).
- **Guia IA:** `api/ia.js` a Vercel → OpenRouter (`deepseek/deepseek-v4.1-flash-1214`, reserva `~deepseek/deepseek-flash-latest`), `reasoning: none`, 420 tokens, CORS restringit, 12 peticions/min per IP, detector de dades personals.
- **Desplegament:** GitHub Pages (client) i Vercel (projecte `innova-ia`, només `api/`).
