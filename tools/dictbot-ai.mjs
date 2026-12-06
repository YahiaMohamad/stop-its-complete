// الذكاء الاصطناعي المجاني جوه GitHub Actions: GitHub Models بالـ GITHUB_TOKEN (لازم permissions: models: read في الـ workflow)
// بنجرّب أكتر من عنوان/موديل لحد ما واحد يرد JSON سليم، وبنفتكر اللي اشتغل
const GHT = process.env.GITHUB_TOKEN, AIM = process.env.AI_MODEL || 'openai/gpt-4.1-mini';
const ROUTES = [
  ['https://models.github.ai/inference/chat/completions', AIM],
  ['https://models.github.ai/inference/chat/completions', 'openai/gpt-4o-mini'],
  ['https://models.inference.ai.azure.com/chat/completions', 'gpt-4o-mini'],
  ['https://models.inference.ai.azure.com/chat/completions', 'gpt-4.1-mini'],
  // بديل مجاني من غير مفتاح لو GitHub Models مش متفعّل للحساب
  ['https://text.pollinations.ai/openai', 'openai', 1],
  ['https://text.pollinations.ai/openai', 'openai-fast', 1],
];
let good = -1, lastP = 0; const GAP = 47000; // Pollinations المجاني: رد واحد كل 45 ثانية
const nap = ms => new Promise(z => setTimeout(z, ms));
 export const AIDBG = [];
async function one(u, model, messages, max, noauth, tries = 3) {
  if (!noauth && !GHT) throw new Error('no token');
  if (noauth) { const w = lastP + GAP - Date.now(); if (w > 0) await nap(w); lastP = Date.now() }
  const c = new AbortController(), t = setTimeout(() => c.abort(), 90000);
  try {
    const r = await fetch(u, { method: 'POST', redirect: 'manual', signal: c.signal, headers: { ...(noauth ? {} : { Authorization: 'Bearer ' + GHT }), 'Content-Type': 'application/json', Accept: 'application/json', 'X-GitHub-Api-Version': '2022-11-28' }, body: JSON.stringify({ model, messages, temperature: 0.1, max_tokens: max }) });
    if (noauth && (r.status === 429 || r.status === 402 || r.status >= 500) && tries > 1) { clearTimeout(t); return one(u, model, messages, max, noauth, tries - 1) }
    const tx = await r.text(); let j; try { j = JSON.parse(tx) } catch (e) { }
    if (!r.ok || !j || !j.choices) throw new Error(`${new URL(u).host} ${model} ${r.status} ${tx.slice(0, 120).replace(/\s+/g, ' ')}`);
    return (j.choices[0] || {}).message?.content || '';
  } finally { clearTimeout(t) }
}
export async function ghAI(messages, max = 1500) {
  const order = good >= 0 ? [good, ...ROUTES.keys()].filter((v, i, a) => a.indexOf(v) === i) : [...ROUTES.keys()];
  let last;
  for (const i of order) {
    try { const out = await one(ROUTES[i][0], ROUTES[i][1], messages, max, ROUTES[i][2]); good = i; return out }
    catch (e) { last = e; if (AIDBG.length < 8) AIDBG.push(e.message) }
  }
  throw last;
}
export const AIMODEL = AIM;
