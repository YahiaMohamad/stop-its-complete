// الذكاء الاصطناعي المجاني جوه GitHub Actions: GitHub Models بالـ GITHUB_TOKEN (لازم permissions: models: read في الـ workflow)
const GHT = process.env.GITHUB_TOKEN, AIM = process.env.AI_MODEL || 'openai/gpt-4.1-mini';
export async function ghAI(messages, max = 1500) {
  if (!GHT) throw new Error('no token');
  const c = new AbortController(), t = setTimeout(() => c.abort(), 90000);
  try {
    const r = await fetch('https://models.github.ai/inference/chat/completions', { method: 'POST', signal: c.signal, headers: { Authorization: 'Bearer ' + GHT, 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ model: AIM, messages, temperature: 0.1, max_tokens: max }) });
    if (!r.ok) throw new Error('models ' + r.status + ' ' + (await r.text()).slice(0, 140));
    const j = await r.json(); return ((j.choices || [])[0] || {}).message?.content || '';
  } finally { clearTimeout(t) }
}
export const AIMODEL = AIM;
