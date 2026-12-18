// Client de la guia IA (DeepSeek V4.1 Flash via OpenRouter, a través de /api/ia a Vercel).
import { AI_URL } from './config.js';
import { detecta } from './privacy.js';

export async function pregunta(mode, missatges, context = '') {
  const tot = missatges.map(m => m.content).join('\n');
  const pii = detecta(tot);
  if (pii.length) return { error: `Abans d'enviar-ho, esborra ${pii.join(', ')}. Fes servir un cas inventat.` };
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 30000);
  try {
    const r = await fetch(AI_URL, {
      method: 'POST', signal: ctl.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, missatges, context }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { error: j.error || 'La guia IA no està disponible ara.' };
    return { text: j.text };
  } catch {
    return { error: "No s'ha pogut connectar amb la guia IA. Pots continuar amb les recomanacions de l'app." };
  } finally { clearTimeout(t); }
}
