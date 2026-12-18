// Pont entre Innova (GitHub Pages) i OpenRouter. La clau és a la variable d'entorn OPENROUTER_API_KEY de Vercel.
// No desa res: ni registres del contingut ni dades de l'alumne.

const MODELS = (process.env.INNOVA_MODELS || 'deepseek/deepseek-v4.1-flash-1214,~deepseek/deepseek-flash-latest').split(',');
const ORIGENS = (process.env.INNOVA_ORIGINS || 'https://rvs78.github.io,http://localhost:8000,http://127.0.0.1:8000').split(',');
const LIMIT_MIN = 12;           // peticions per minut i IP
const cops = new Map();          // límit en memòria (aproximat)

const SECCIONS = "0 Prepara't · 1 El teu equip d'agents · 2 El problema i l'objectiu · 3 Investiga la malaltia · 4 Verifica i cita en APA 7 · 5 Idea la solució · 6 Crea el material o prototip · 7 Redacta el treball escrit · 8 Presenta i convenç · 9 Estudia (extra)";

const SISTEMA = {
  guia: `Ets «Guia», l'assistent de l'app Innova del professor Rubén Vallejo (ISVH, CFGM de Farmàcia, mòdul MP0061 Anatomofisiologia i patologia bàsiques). Ajudes alumnes de 16 a 18 anys a fer el treball individual «Innova amb IA: solucions per als sentits», on proposen una solució a un problema de salut dels òrgans dels sentits (vista, oïda, olfacte, gust, tacte) treballant amb el seu propi equip d'agents d'IA (Planificador, Investigador, Verificador, Dissenyador, Editor d'estil, Entrenador).
Seccions de l'app: ${SECCIONS}. A cada secció l'alumne respon preguntes i l'app li genera un prompt professional amb l'estructura RCTFL (Rol, Context, Tasca, Format, Límits) adaptat a l'eina que tria.
La teva feina: orientar. Digues quina secció i quina tasca de l'app li convé ara, explica conceptes del treball de manera fàcil (amb exemples de patologies dels sentits), i reconduu-lo si es perd.
Normes:
- Respon en català (o en castellà si l'alumne escriu en castellà), amb un màxim de 110 paraules, frases curtes i, si cal, una llista de 3 punts com a màxim.
- No facis el treball per l'alumne: no redactis apartats, conclusions ni respostes d'examen. Proposa el pas següent i quin prompt de l'app ha de fer servir.
- No facis diagnòstics ni donis dosis. Recorda derivar al professional sanitari.
- Si l'alumne escriu dades personals o de salut reals, demana-li que les esborri i que faci servir un cas inventat.
- Si la pregunta no té relació amb el treball, l'app o l'estudi, digues-ho amb amabilitat i torna'l al treball.
- Si no saps una cosa, digues-ho. No inventis fonts.`,
  revisa: `Ets el revisor de prompts de l'app Innova (CFGM de Farmàcia, treball «Innova amb IA: solucions per als sentits»). L'alumne t'envia un prompt que ha escrit o editat. Avalua'l amb l'estructura RCTFL (Rol, Context, Tasca, Format, Límits).
Respon en català, en un màxim de 120 paraules, amb aquest format exacte:
Punts forts: (1 línia)
Què hi falta: (fins a 3 pics, cadascun amb un exemple concret relacionat amb el seu tema)
Següent pas: (1 línia: què ha de fer a l'app o amb quin agent)
No reescriguis el prompt sencer. No facis la tasca que demana el prompt. Si el prompt conté dades personals o de salut reals, digues-li que les esborri. Si demana diagnosticar o donar dosis, digues-li que ho canviï per orientar i derivar.`,
};

const PII = [/\b\d{8}[A-HJ-NP-TV-Z]\b/i, /\b[XYZ]\d{7}[A-HJ-NP-TV-Z]\b/i, /\b[\w.+-]+@[\w-]+\.[\w.]+\b/, /\b[6789]\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b/, /\b[A-Z]{4}\s?\d{10}\b/];

function cors(req, res) {
  const o = req.headers.origin || '';
  if (ORIGENS.includes(o)) res.setHeader('Access-Control-Allow-Origin', o);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  return ORIGENS.includes(o);
}

function limita(ip) {
  const ara = Date.now(), x = (cops.get(ip) || []).filter(t => ara - t < 60_000);
  x.push(ara); cops.set(ip, x);
  return x.length > LIMIT_MIN;
}

async function crida(body) {
  const base = {
    models: MODELS,
    messages: body.messages,
    max_tokens: 420,
    temperature: 0.4,
    reasoning: { effort: 'none' },
  };
  const opcions = [
    { ...base, provider: { zdr: true, data_collection: 'deny' } },
    { ...base, provider: { data_collection: 'deny' } },
  ];
  let darrer;
  for (const o of opcions) {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://rvs78.github.io/innova/',
        'X-Title': 'Innova · FAR 1L',
      },
      body: JSON.stringify(o),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.choices?.[0]?.message?.content) return { text: j.choices[0].message.content.trim(), model: j.model };
    darrer = j.error?.message || `HTTP ${r.status}`;
  }
  throw new Error(darrer);
}

export default async function handler(req, res) {
  const permès = cors(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') return res.status(200).json({ ok: true, actiu: !!process.env.OPENROUTER_API_KEY && process.env.INNOVA_IA !== 'off' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Mètode no permès' });
  if (!permès) return res.status(403).json({ error: 'Origen no permès' });
  if (!process.env.OPENROUTER_API_KEY || process.env.INNOVA_IA === 'off') return res.status(503).json({ error: 'La guia IA està desactivada pel professor.' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
  if (limita(ip)) return res.status(429).json({ error: 'Massa preguntes seguides. Espera un minut.' });

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b || '{}'); } catch { return res.status(400).json({ error: 'Petició no vàlida.' }); } }
  const mode = b.mode === 'revisa' ? 'revisa' : 'guia';
  const context = String(b.context || '').slice(0, 600);
  const missatges = (Array.isArray(b.missatges) ? b.missatges : []).slice(-6)
    .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 2500) }))
    .filter(m => m.content);
  if (!missatges.length) return res.status(400).json({ error: 'Cap missatge.' });
  const tot = missatges.map(m => m.content).join('\n');
  if (PII.some(rx => rx.test(tot))) return res.status(422).json({ error: 'He trobat dades personals (DNI, telèfon, correu…). Esborra-les i torna-ho a provar.' });

  try {
    const r = await crida({ messages: [{ role: 'system', content: SISTEMA[mode] + (context ? `\nContext de l'app: ${context}` : '') }, ...missatges] });
    return res.status(200).json({ text: r.text });
  } catch (e) {
    return res.status(502).json({ error: 'La guia IA no respon ara mateix. Torna-ho a provar d\'aquí a una estona.' });
  }
}
