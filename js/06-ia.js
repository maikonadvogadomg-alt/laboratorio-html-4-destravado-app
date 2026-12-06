/* =========================================================================
   🧪 Laboratório HTML — 06-ia.js · 🤖 AS IAs (05/12-E)
   Cole QUALQUER chave: ele reconhece sozinho de quem é (pelo começo dela).
   Guarda várias. A 1ª é a principal; se ela falhar (sem crédito, fora do ar,
   bloqueada), tenta a próxima sozinho.
   As chaves ficam SÓ neste aparelho. Nunca mande chave para ninguém.
   ========================================================================= */
(function (L) {
  'use strict';
  const CH = 'lab-html:ias', CH_VELHA = 'lab-html:ia';
  // tipo: 'gemini' | 'claude' | 'oa' (jeito OpenAI: a maioria usa)
  const PROV = {
    claude:     { nome: 'Claude (Anthropic)', tipo: 'claude', modelo: 'claude-haiku-4-5' },
    gemini:     { nome: 'Gemini (Google)', tipo: 'gemini', modelo: 'gemini-2.5-flash' },
    groq:       { nome: 'Groq', tipo: 'oa', url: 'https://api.groq.com/openai/v1/chat/completions', modelo: 'llama-3.3-70b-versatile' },
    openrouter: { nome: 'OpenRouter', tipo: 'oa', url: 'https://openrouter.ai/api/v1/chat/completions', modelo: 'openrouter/auto' },
    openai:     { nome: 'OpenAI (ChatGPT)', tipo: 'oa', url: 'https://api.openai.com/v1/chat/completions', modelo: 'gpt-4o-mini' },
    deepseek:   { nome: 'DeepSeek', tipo: 'oa', url: 'https://api.deepseek.com/chat/completions', modelo: 'deepseek-chat' },
    mistral:    { nome: 'Mistral', tipo: 'oa', url: 'https://api.mistral.ai/v1/chat/completions', modelo: 'mistral-small-latest' },
    perplexity: { nome: 'Perplexity', tipo: 'oa', url: 'https://api.perplexity.ai/chat/completions', modelo: 'sonar' },
    xai:        { nome: 'Grok (xAI)', tipo: 'oa', url: 'https://api.x.ai/v1/chat/completions', modelo: 'grok-3-mini' },
    ollama:     { nome: 'Ollama (no computador, grátis)', tipo: 'oa', url: 'http://127.0.0.1:11434/v1/chat/completions', modelo: 'llama3.2', semChave: true },
  };
  L.IA_PROV = PROV;
  /** Reconhece de quem é a chave pelo começo dela. */
  L.iaAdivinhar = (k) => {
    k = String(k || '').trim();
    if (/^sk-ant-/.test(k)) return 'claude';
    if (/^AIza|^AQ\./.test(k)) return 'gemini';
    if (/^gsk_/.test(k)) return 'groq';
    if (/^sk-or-/.test(k)) return 'openrouter';
    if (/^pplx-/.test(k)) return 'perplexity';
    if (/^xai-/.test(k)) return 'xai';
    if (/^sk-proj-|^sk-svcacct-/.test(k)) return 'openai';
    if (/^sk-[a-f0-9]{32}$/.test(k)) return 'deepseek';
    if (/^[A-Za-z0-9]{32}$/.test(k)) return 'mistral';
    if (/^sk-/.test(k)) return 'openai';
    return '';
  };
  const ler = () => {
    try {
      const v = JSON.parse(localStorage.getItem(CH) || 'null');
      if (Array.isArray(v)) return v;
      const velha = JSON.parse(localStorage.getItem(CH_VELHA) || 'null'); // da versão antiga (1 chave só)
      if (velha && velha.chave) return [{ prov: velha.prov || L.iaAdivinhar(velha.chave) || 'gemini', chave: velha.chave, modelo: velha.modelo || '' }];
    } catch (e) {}
    return [];
  };
  const gravar = (l) => { try { localStorage.setItem(CH, JSON.stringify(l)); } catch (e) {} };
  L.iaLista = ler;
  L.iaGuardarLista = gravar;
  L.iaLigada = () => ler().some((x) => x.chave || (PROV[x.prov] && PROV[x.prov].semChave));
  // compatível com o jeito antigo (uma IA)
  L.iaCfg = () => ler()[0] || { prov: 'gemini', chave: '', modelo: '' };
  L.iaGuardar = (c) => { const l = ler(); if (l.length) l[0] = c; else l.push(c); gravar(l); };

  async function uma(c, texto, sistema) {
    const P = PROV[c.prov]; if (!P) throw new Error('IA desconhecida: ' + c.prov);
    const modelo = c.modelo || P.modelo;
    let r, j;
    try {
      if (P.tipo === 'gemini') {
        r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelo) + ':generateContent?key=' + encodeURIComponent(c.chave), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ systemInstruction: sistema ? { parts: [{ text: sistema }] } : undefined, contents: [{ role: 'user', parts: [{ text: texto }] }] }) });
        j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error((j.error && j.error.message) || 'erro ' + r.status);
        return ((((j.candidates || [])[0] || {}).content || {}).parts || []).map((x) => x.text || '').join('');
      }
      if (P.tipo === 'claude') {
        r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': c.chave, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: modelo, max_tokens: 4000, system: sistema || undefined, messages: [{ role: 'user', content: texto }] }) });
        j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error((j.error && j.error.message) || 'erro ' + r.status);
        return (j.content || []).map((x) => x.text || '').join('');
      }
      const h = { 'Content-Type': 'application/json' }; if (c.chave) h.Authorization = 'Bearer ' + c.chave;
      if (c.prov === 'openrouter') { h['HTTP-Referer'] = location.origin.startsWith('http') ? location.origin : 'https://laboratorio-html.local'; h['X-Title'] = 'Laboratorio HTML'; }
      r = await fetch(c.url || P.url, { method: 'POST', headers: h, body: JSON.stringify({ model: modelo, messages: (sistema ? [{ role: 'system', content: sistema }] : []).concat([{ role: 'user', content: texto }]) }) });
      j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((j.error && (j.error.message || j.error)) || 'erro ' + r.status);
      return (((j.choices || [])[0] || {}).message || {}).content || '';
    } catch (e) {
      if (e instanceof TypeError) throw new Error(c.prov === 'ollama' ? 'o Ollama não está ligado neste aparelho' : 'o navegador bloqueou ou está sem internet');
      throw e;
    }
  }
  /** Pergunta para a 1ª IA; se falhar, para a próxima. Devolve o texto. */
  L.iaChat = async (msgs, sistema) => {
    const lista = ler().filter((x) => x.chave || (PROV[x.prov] && PROV[x.prov].semChave));
    if (!lista.length) throw new Error('Ponha uma chave em ⚙️ IA (a do Gemini e a da Groq têm uso grátis).');
    const texto = msgs.map((m) => m.content).join('\n\n'), erros = [];
    for (const c of lista) {
      try { const t = await uma(c, texto, sistema); L.iaUltima = PROV[c.prov].nome; return t; }
      catch (e) { erros.push(PROV[c.prov].nome + ': ' + e.message); }
    }
    throw new Error('Nenhuma IA respondeu:\n' + erros.join('\n'));
  };
  L.iaTestar = async (c) => uma(c, 'Responda só: ok', '');
})(window.LAB);
