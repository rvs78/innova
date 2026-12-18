# Innova · Laboratori de prompts

Aplicació web per a l'alumnat de **1r de CFGM de Farmàcia i Parafarmàcia (FAR 1L)**, mòdul **MP0061 Anatomofisiologia i patologia bàsiques**, ISVH · Institut d'FP Sanitària Vall d'Hebron. Acompanya el treball individual **«Innova amb IA: solucions per als sentits»**.

**App:** https://rvs78.github.io/innova/ · contrasenya de classe: la que doni el professor.

## Què fa

- **10 seccions del treball** (Prepara't → Estudia). Cada secció té les seves tasques i cada tasca és un assistent de preguntes curtes que genera un **prompt professional RCTFL** (Rol, Context, Tasca, Format, Límits) adaptat a l'eina triada (ChatGPT, Claude, Gemini, Perplexity, Gemini Notebook, generadors d'imatge i vídeo…).
- **Bateria de 53 plantilles en fitxer pla** (`data/sections.js`): generar prompts **no fa servir IA** ni connexió.
- **El projecte de l'alumne** (sentit, malaltia amb terme MeSH, públic, tipus de solució) s'omple una vegada i s'aplica a tots els prompts.
- **Prompt editable**, variants (més curt, més detallat, per a un professional, pas a pas) i puntuació local de qualitat.
- **«Com continuar»** després de cada prompt i suggeriments al tauler.
- **El meu compte**: guardats (inclosos els prompts editats), preferits, suggeriments, ruta i fitxer.
- **Biblioteca**, **Eines** (64 eines amb captura, gratuïtat i edat mínima, webs de prompts i fonts de salut) i **Compara models** amb exemples de patologies i sentits.
- **Avís de privacitat** (4 compromisos) abans de copiar, obrir una eina o fer servir la guia IA, i detector local de dades personals.
- **Guia IA** opcional (interruptor «IA» a la capçalera, activat per defecte) per orientar l'alumne dins l'app.

## Sense base de dades

- Tot es desa **al navegador** (`localStorage`, clau `innova-v1:<correu>`).
- L'alumne **descarrega un fitxer de guardats** (`Innova_<nom>_<data>.innova.json`, signat) i el **carrega a la pantalla d'entrada** en un altre ordinador.
- No hi ha seguiment del professorat ni puntuació: l'app és una eina d'ajuda, no d'avaluació.

## Guia IA (opcional)

- El navegador crida un intermediari a Vercel (`api/ia.js`) que guarda la clau d'OpenRouter. **La clau no és mai al repositori ni al navegador.**
- Model: `deepseek/deepseek-v4.1-flash-1214`, amb `~deepseek/deepseek-flash-latest` de reserva; proveïdors sense retenció de dades quan n'hi ha (`zdr`, `data_collection: deny`).
- Respostes curtes en català; no fa la feina, no diagnostica, retorna al treball si l'alumne se'n va del tema; bloqueja dades personals també al servidor.
- Variables d'entorn a Vercel: `OPENROUTER_API_KEY` (obligatòria), `INNOVA_IA=off` (apaga la guia per a tothom), `INNOVA_MODELS` (llista de models separada per comes), `INNOVA_ORIGINS` (orígens permesos).
- Si la guia no respon, l'app continua funcionant amb els suggeriments locals.

## Estructura

```
index.html · styles.css
js/      app (rutes), wizard, guide (guia IA), pages, engine (motor de prompts), state (guardats), privacy, ui, icons, ai, config
data/    sections (bateria i preguntes), eines (64), sentits (MeSH), models, webs
api/     ia.js (funció de Vercel)
assets/  fonts locals (OFL), logos, imatges
tests/   check.mjs
```

## Proves

```
npm test        # valida dades i genera les 408 combinacions plantilla × eina
python3 -m http.server 8000
```

Autor: **Rubén Vallejo Sáez** · ruben.vallejo@isvh.cat · Curs 2026-2027.
