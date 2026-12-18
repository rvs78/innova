// Comparador de models. Font: Guia de l'alumne (secció 8) i presentació de classe.
// Rànquings d'Arena (vots a cegues) del 16/12/2026. Les condicions canvien: revisa-les abans de fer-les servir.

export const DATA_MODELS = '16/12/2026';

export const TASQUES = [
  { tasca: 'Idees i esborranys', eina: 'ChatGPT, Mistral Vibe', alt: 'Duck.ai, DeepSeek, Gemini' },
  { tasca: 'Comparar models', eina: 'Arena, Poe', alt: 'Duck.ai' },
  { tasca: 'Buscar informació amb fonts', eina: 'Perplexity', alt: 'Consensus, Semantic Scholar' },
  { tasca: 'Estudiar els teus documents', eina: 'Gemini Notebook', alt: 'ChatGPT amb el PDF' },
  { tasca: 'Comprovar fonts i cites APA', eina: 'PubMed, Google Acadèmic, ZoteroBib', alt: 'Scribbr' },
  { tasca: 'Imatges i infografies', eina: 'ChatGPT, Raphael, Napkin AI', alt: 'Canva, Copilot, Leonardo' },
  { tasca: 'Vídeo amb IA', eina: 'Google Flow (18+)', alt: 'Dreamina, PixVerse, Kling' },
  { tasca: 'Edició de vídeo, veu i subtítols', eina: 'Clipchamp, ElevenLabs', alt: 'CapCut, TurboScribe' },
  { tasca: "Prototip d'app, web o 3D", eina: 'Lovable, MIT App Inventor, Tinkercad', alt: 'Google AI Studio (18+)' },
];

export const TEXT = [
  { nom: 'Duck.ai', on: 'duckai', bo: 'Provar sense registrar-te. Diversos models en un sol lloc.', edat: 'Sense compte', exemple: "«Explica'm la fisiopatologia del glaucoma en tres nivells.»" },
  { nom: 'ChatGPT', on: 'chatgpt', bo: 'Esborranys, esquemes, taules i imatges amb text llegible.', edat: '13+ (13-17: mode Teens)', exemple: "«Fes una pluja d'idees per prevenir l'otitis en nedadors.»" },
  { nom: 'Gemini', on: 'gemini', bo: 'Integrat amb Google; bo per a estudiar amb Gemini Notebook.', edat: '18+ amb compte personal (UE)', exemple: "«Resumeix aquest article sobre presbiacúsia.»" },
  { nom: 'Mistral Vibe', on: 'mistral', bo: 'Empresa europea (RGPD). Bon segon model per verificar.', edat: 'Consulta les condicions', exemple: "«Verifica aquesta taula de signes d'alarma de l'ull vermell.»" },
  { nom: 'DeepSeek', on: 'deepseek', bo: 'Raona pas a pas; útil com a verificador.', edat: 'Consulta les condicions', exemple: '«Classifica aquestes afirmacions com a correctes o dubtoses.»', compte: 'Dades fora de la UE: mai dades personals.' },
  { nom: 'Perplexity', on: 'perplexity', bo: 'Cerca amb fonts citades.', edat: 'Consulta les condicions', exemple: "«Prevalença de l'anòsmia després d'infeccions víriques, amb fonts.»" },
  { nom: 'Claude', on: 'claude', bo: 'Textos llargs i ben estructurats.', edat: '18+', exemple: '«Revisa l\'estructura del meu treball escrit.»' },
];

export const IMATGE = [
  { lloc: '1–4', nom: 'GPT Image 2.5 i 2.6', empresa: 'OpenAI', on: 'ChatGPT, pocs usos al dia', bo: 'Cartells i infografies amb text llegible', exemple: "Cartell de l'otitis de piscina amb el títol escrit" },
  { lloc: '5', nom: 'MAI Image 2.7', empresa: 'Microsoft', on: 'Copilot', bo: 'Alternativa amb compte Microsoft', exemple: "Il·lustració d'una persona gran amb audiòfon" },
  { lloc: '7', nom: 'Muse Image 2', empresa: 'Meta', on: 'No confirmat a Espanya (18+)', bo: 'Qualitat alta', exemple: '—' },
  { lloc: '8', nom: 'Nano Banana 3', empresa: 'Google', on: 'Gemini i Flow (18+), Raphael', bo: 'Editar i mantenir el mateix personatge', exemple: 'La mateixa noia en 4 escenes de la campanya' },
  { lloc: '10', nom: 'Grok Imagine Image 2.0', empresa: 'xAI', on: "Limitat, amb marca d'aigua", bo: 'No recomanat per al treball', exemple: '—' },
];

export const VIDEO = [
  { lloc: '1', nom: 'Muse Video 2', empresa: 'Meta', on: 'No confirmat a Espanya', bo: 'El millor del rànquing' },
  { lloc: '2–4', nom: 'Gemini Omni Flash i Veo 3.1 Lite', empresa: 'Google', on: 'Google Flow: 50 crèdits al dia (18+)', bo: 'Plans curts realistes' },
  { lloc: '5', nom: 'Kling 4.0', empresa: 'Kuaishou', on: 'Crèdits mensuals', bo: 'Moviment natural' },
  { lloc: '7–8', nom: 'Seedance 2.5 i 2.0', empresa: 'ByteDance', on: 'Dreamina: crèdits diaris', bo: 'Animar una imatge' },
  { lloc: '—', nom: 'PixVerse', empresa: 'PixVerse', on: "30 crèdits al dia, baixa resolució i marca d'aigua", bo: 'Pràctica diària' },
  { lloc: '—', nom: 'Grok i Sora', empresa: 'xAI · OpenAI', on: 'Grok: només de pagament. Sora: tancat el 2026', bo: 'Fora de joc' },
];

// «Quin em convé?» en 3 preguntes
export function recomana({ vull, majorEdat, senseCompte }) {
  const r = {
    text: senseCompte ? ['Duck.ai', 'Arena'] : majorEdat ? ['ChatGPT', 'Gemini', 'Mistral Vibe'] : ['ChatGPT (mode Teens)', 'Duck.ai', 'Mistral Vibe'],
    fonts: senseCompte ? ['Perplexity (sense compte)', 'PubMed'] : ['Perplexity', 'Consensus', 'PubMed'],
    estudi: majorEdat && !senseCompte ? ['Gemini Notebook'] : ['ChatGPT amb el PDF', 'Duck.ai'],
    imatge: senseCompte ? ['Raphael (mode bàsic)'] : majorEdat ? ['ChatGPT', 'Gemini (Nano Banana 3)', 'Raphael'] : ['ChatGPT', 'Raphael', 'Canva'],
    video: majorEdat && !senseCompte ? ['Google Flow', 'Dreamina'] : ['Dreamina', 'PixVerse', 'Grava-ho tu amb el mòbil'],
  };
  return r[vull] || r.text;
}
