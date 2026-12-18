# DESIGN.md · «Laboratori verd»

Mateixa identitat que la Guia de l'alumne i la presentació del treball.

## Color
| Token | Hex | Ús |
|---|---|---|
| night | #0B2E25 | capçalera, entrada, targetes fosques |
| forest | #0F5D4A | botons, accent principal |
| leaf | #23875C | hover, icones |
| glow | #7FE0B0 | ECG, focus, progrés |
| mint | #E4F3EA | fons de blocs i opcions triades |
| paper | #F2F9F5 | fons general |
| ink | #16251E | text |
| muted | #4A5B53 | text secundari |

Cada secció porta el color de la seva categoria de la guia (A–I) a la vora superior i al número.

## Tipografia
- **Bricolage Grotesque** 600-800: títols i números.
- **Atkinson Hyperlegible** 400/700: text (llegibilitat per a tothom).
- **JetBrains Mono**: només el text dels prompts i els termes MeSH.
Totes locals (OFL).

## Forma i moviment
- Radi 18 px a targetes, 999 px a botons i xips. Ombra verda suau.
- Un sol moment animat: el traç d'ECG de l'entrada. La resta, transicions curtes que responen a l'acció (pregunta nova, prompt generat, panell de la guia).
- `prefers-reduced-motion` i l'opció «Menys moviment» ho apaguen tot.

## Disposició
- Escriptori: capçalera + barra lateral (navegació i 10 seccions) + contingut (màx. 1240 px).
- Mòbil (< 960 px): barra inferior de 5 pestanyes; botó de guia circular; navegació de l'assistent fixa a sota.
- Punts de tall: 360 · 640 · 960 · 1100 · 1500.

## Accessibilitat
Focus visible verd, objectius ≥ 44 px, contrast AA, text gran i alt contrast opcionals, enllaç «Salta al contingut».
