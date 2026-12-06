/* 🧪 Laboratório HTML — 99-app.js: liga as abas, os botões e a ferramenta 🎯 Tocar e mudar. */
(function (L) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const E = L.esc;
  let aba = 'ver';

  // ── a ferramenta 🎯 (ferramentas/laboratorio-visual.html) fala com este app por aqui ──
  window.SK = {
    fs: {
      get project() { return L.P.nome ? { name: L.P.nome } : null; },
      list: () => L.listar(), read: (p) => L.ler(p), exists: (p) => L.existe(p),
      write: (p, t) => L.escrever(p, t),
      readDataURL: (p) => (L.existe(p) ? L.dataURL(p) : null),
    },
    ai: { get chat() { return L.iaLigada() ? L.iaChat : null; } },
    toast: (t) => L.aviso(t, 'ok'),
    checkpoints: { auto: (r) => L.foto(r || 'Antes do 🎯 Salvar') },
  };

  // a ferramenta 🎯: no arquivo único vem DENTRO (window.LV_HTML); nos módulos, da pasta ferramentas/
  function abrirLV() { const f = $('lv'); if (f.dataset.ok) return; f.dataset.ok = '1'; if (window.LV_HTML) f.srcdoc = window.LV_HTML; else f.src = 'ferramentas/laboratorio-visual.html'; }
  const lvAberto = () => !!$('lv').dataset.ok;
  // ── abas ──
  function mostrarAba(a) {
    aba = a;
    document.querySelectorAll('#abas button').forEach((b) => b.classList.toggle('on', b.dataset.aba === a));
    const tem = !!L.P.nome;
    const livre = ['ia', 'limpar', 'ajuda'].includes(a);
    $('vazio').hidden = tem || livre;
    document.querySelectorAll('#corpo>section[data-p]').forEach((s) => { s.hidden = s.dataset.p !== a || (!tem && !livre); });
    if (a === 'limpar') L.pintarLimpar(document.querySelector('[data-p="limpar"]'));
    if (a === 'ajuda') L.pintarAjuda(document.querySelector('[data-p="ajuda"]'));
    if (!tem && !livre) return;
    if (a === 'ver') abrirLV();
    if (a === 'consertar') pintarConsertar(null);
    if (a === 'dividir') pintarDividir();
    if (a === 'procurar') L.pintarProcurar(document.querySelector('[data-p="procurar"]'));
    if (a === 'arquivos') pintarArquivos();
    if (a === 'ia') pintarIA();
  }
  $('abas').addEventListener('click', (e) => { const b = e.target.closest('[data-aba]'); if (b) mostrarAba(b.dataset.aba); });

  // ── quando o projeto muda ──
  L.aoMudar((tipo) => {
    const tem = !!L.P.nome;
    $('proj').textContent = tem ? '📁 ' + L.P.nome + ' · ' + L.P.arquivos.size + ' arquivo(s)' : '';
    ['b-zip', 'b-mandar', 'b-fechar'].forEach((id) => { $(id).disabled = !tem; });
    $('b-voltar').hidden = !L.temFoto();
    document.querySelector('[data-aba="react"]').hidden = !(tem && L.ehReact());
    if (tipo !== 'escrever' && lvAberto()) { try { $('lv').contentWindow.postMessage('lv-recarregar', '*'); } catch (e) {} }
    if (tipo === 'abrir') { conserteiAoAbrir(); }
    if (tipo !== 'escrever' || aba !== 'ver') mostrarAba(aba);
  });
  function conserteiAoAbrir() {
    const r = L.consertar(true);
    if (r.feitos.length) L.aviso('🔧 Achei ' + r.feitos.length + ' coisa(s) para consertar sozinho — veja na aba 🔧 Consertar.', 'ok');
  }

  // ── 🔧 Consertar ──
  function pintarConsertar(ultimo) {
    const sec = document.querySelector('[data-p="consertar"]');
    const olhar = L.consertar(true);
    sec.innerHTML = '<div class="cx"><h3>🔧 Consertar sozinho</h3><p class="mut">Ele arruma o que dá sem você procurar nada. Antes, tira uma foto: <b>↩ Desfazer</b> (lá em cima) volta tudo.</p>' +
      (olhar.feitos.length ? '<p><b>O que eu vou consertar:</b></p><ul class="lista">' + olhar.feitos.map((t) => '<li>' + E(t) + '</li>').join('') + '</ul><button class="bt f grande" id="c-ir">🔧 Consertar tudo sozinho</button>'
        : '<p class="ok">✅ Não achei nada para consertar sozinho.</p>') + '</div>' +
      (ultimo ? '<div class="cx"><h3 class="ok">✅ Consertei</h3><ul class="lista">' + ultimo.map((t) => '<li>' + E(t) + '</li>').join('') + '</ul><p class="mut">Veja como ficou em 🎯 Ver e mudar. Para levar: ⬇ ZIP ou 📤.</p></div>' : '') +
      (olhar.avisos.length ? '<div class="cx"><h3>👀 Para você saber (não mexi)</h3><ul class="lista">' + olhar.avisos.map((t) => '<li>' + E(t) + '</li>').join('') + '</ul></div>' : '');
    const b = $('c-ir'); if (b) b.onclick = () => { const r = L.consertar(false); pintarConsertar(r.feitos); L.aviso('🔧 Pronto: ' + r.feitos.length + ' conserto(s).', 'ok'); };
  }

  // ── ✂️ Dividir ──
  function pintarDividir() {
    const sec = document.querySelector('[data-p="dividir"]');
    const html = L.listar().filter((p) => /\.html?$/i.test(p)).map((p) => ({ p, t: L.tamanhoDe(p) })).sort((a, b) => b.t - a.t);
    sec.innerHTML = '<div class="cx"><h3>✂️ Dividir · 🔗 Juntar</h3><p class="mut">Dividir: o HTML vira pedaços (css + js). Juntar: os pedaços voltam para 1 arquivo.</p>' +
      (html.length ? html.map((x, i) => '<div class="linha"><span class="nome">📄 ' + E(x.p) + '<br><small class="mut">' + L.tam(x.t) + '</small></span><button class="bt" data-div="' + i + '"' + (x.t < 8 * 1024 ? ' disabled title="Pequeno: não precisa"' : '') + '>✂️ Dividir</button><button class="bt" data-jun="' + i + '">🔗 Juntar</button></div>').join('') : '<p class="mut">Não tem HTML neste projeto.</p>') + '</div><div id="d-res"></div>';
    sec.querySelectorAll('[data-div]').forEach((b) => { b.onclick = () => {
      const x = html[+b.dataset.div];
      try { const r = L.dividir(x.p); $('d-res').innerHTML = r.novos.length ? '<div class="cx"><h3 class="ok">✅ ' + E(x.p) + ' dividido</h3><p class="mut">De ' + L.tam(r.antes) + ' para ' + L.tam(r.depois) + '. Arquivos novos:</p><ul class="lista">' + r.novos.map((n) => '<li>' + E(n) + '</li>').join('') + '</ul><p class="mut">Confira em 🎯 Ver e mudar (▶ Usar) se tudo funciona. Se não: ↩ Desfazer.</p></div>' : '<div class="cx"><p>Não tinha pedaço grande para tirar (estilos e códigos já estão separados ou são pequenos).</p></div>'; }
      catch (e) { $('d-res').innerHTML = '<div class="cx ruim">⚠ ' + E(e.message) + '</div>'; }
    }; });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-jun]'); if (!b) return;
    const html = L.listar().filter((p) => /\.html?$/i.test(p)).map((p) => ({ p, t: L.tamanhoDe(p) })).sort((a, c) => c.t - a.t);
    const x = html[+b.dataset.jun]; if (!x) return;
    try { const r = L.juntar(x.p); $('d-res').innerHTML = '<div class="cx"><h3 class="ok">✅ ' + E(r.saida) + '</h3><p class="mut">' + r.n + ' peça(s) colocadas dentro. Está em 📁 Arquivos.</p></div>'; }
    catch (er) { $('d-res').innerHTML = '<div class="cx ruim">⚠ ' + E(er.message) + '</div>'; }
  });

  // ── 📁 Arquivos ──
  let abertoArq = null, apagarArmado = null;
  function pintarArquivos() {
    const sec = document.querySelector('[data-p="arquivos"]');
    if (abertoArq && L.existe(abertoArq)) {
      const t = L.ehTexto(abertoArq) ? L.ler(abertoArq) : null;
      sec.innerHTML = '<div class="barra" style="margin:-10px -12px 10px"><button class="bt" id="a-volta">⬅ Lista</button><b style="flex:1;overflow-wrap:anywhere">' + E(abertoArq) + '</b>' + (t != null ? '<button class="bt f" id="a-salva">💾 Salvar</button>' : '') + '</div>' +
        (t != null ? '<textarea class="cod" id="a-txt" spellcheck="false">' + E(t) + '</textarea>' : /^image\//.test(L.mime(abertoArq)) ? '<img src="' + L.dataURL(abertoArq) + '" style="max-width:100%">' : '<p class="mut">Arquivo que não é texto (' + L.tam(L.tamanhoDe(abertoArq)) + ').</p>');
      $('a-volta').onclick = () => { abertoArq = null; pintarArquivos(); };
      if ($('a-salva')) $('a-salva').onclick = () => { L.escrever(abertoArq, $('a-txt').value); L.aviso('💾 Salvo: ' + abertoArq, 'ok'); if (lvAberto()) try { $('lv').contentWindow.postMessage('lv-recarregar', '*'); } catch (e) {} };
      return;
    }
    const l = L.listar();
    sec.innerHTML = '<div class="cx"><h3>📁 ' + E(L.P.nome) + ' — ' + l.length + ' arquivo(s)</h3>' + l.map((p, i) => '<div class="linha"><span class="nome">' + (L.ehSegredo(p) ? '🔒 ' : '') + E(p) + ' <small class="mut">' + L.tam(L.tamanhoDe(p)) + '</small></span><button class="bt pq" data-ab="' + i + '">👁 Abrir</button><button class="bt pq vm" data-ap="' + i + '">' + (apagarArmado === p ? 'Toque de novo' : '🗑') + '</button></div>').join('') + '</div>';
    sec.querySelectorAll('[data-ab]').forEach((b) => { b.onclick = () => { abertoArq = l[+b.dataset.ab]; pintarArquivos(); }; });
    sec.querySelectorAll('[data-ap]').forEach((b) => { b.onclick = () => { const p = l[+b.dataset.ap]; if (apagarArmado !== p) { apagarArmado = p; pintarArquivos(); return; } apagarArmado = null; L.foto('Antes de apagar ' + p); L.apagar(p); L.aviso('🗑 Apagado: ' + p + ' (↩ Desfazer volta).', 'ok'); }; });
  }

  // ── ⚙️ IA ──
  function pintarIA() {
    const sec = document.querySelector('[data-p="ia"]'), P = L.IA_PROV, l = L.iaLista();
    const opcoes = Object.keys(P).map((k) => '<option value="' + k + '">' + E(P[k].nome) + '</option>').join('');
    sec.innerHTML = '<div class="cx"><h3>⚙️ As IAs (opcional)</h3><p class="mut">Para <b>"🤖 a IA muda só este pedaço"</b> no 🎯 e para explicar erro do React. O resto funciona sem IA e sem gastar nada.</p>' +
      '<p><b>Cole qualquer chave</b> — ele reconhece sozinho de quem é. Pode guardar várias: a <b>1ª</b> é a principal; se ela falhar, tenta a próxima.</p>' +
      (l.length ? l.map((c, i) => '<div class="linha"><span class="nome">' + (i === 0 ? '⭐ ' : (i + 1) + '. ') + '<b>' + E((P[c.prov] || {}).nome || c.prov) + '</b><br><small class="mut">' + (c.chave ? '••••' + E(c.chave.slice(-4)) : 'sem chave') + (c.modelo ? ' · ' + E(c.modelo) : '') + '</small></span>' +
        (i ? '<button class="bt pq" data-sobe="' + i + '" title="Passar para cima">⬆</button>' : '') + '<button class="bt pq" data-tst="' + i + '">🧪</button><button class="bt pq vm" data-tira="' + i + '">🗑</button></div>').join('') : '<p class="mut">Nenhuma chave ainda.</p>') +
      '<p id="i-msg"></p></div>' +
      '<div class="cx"><h3>＋ Pôr uma chave</h3>' +
      '<input class="campo" id="i-chave" type="password" autocomplete="off" placeholder="cole a chave aqui (não cole em chat!)">' +
      '<div id="i-quem" class="mut pq" style="margin:-4px 0 6px"></div>' +
      '<label>De quem é</label><select class="campo" id="i-prov">' + opcoes + '</select>' +
      '<label>Modelo (pode deixar vazio = automático)</label><input class="campo" id="i-modelo" placeholder="automático">' +
      '<div class="linha" style="border:0"><button class="bt f" id="i-salva">💾 Guardar e testar</button></div>' +
      '<p class="mut pq">🔒 As chaves ficam <b>só neste aparelho</b>. Nunca mande chave para ninguém — nem em chat, nem WhatsApp. Algumas IAs (Perplexity, DeepSeek) às vezes são bloqueadas pelo navegador: aí ele pula para a próxima.</p></div>';
    $('i-chave').oninput = () => { const k = $('i-chave').value.trim(), q = L.iaAdivinhar(k); $('i-quem').textContent = k ? (q ? '✅ Parece chave do ' + P[q].nome : '❓ Não reconheci: escolha de quem é aqui embaixo') : ''; if (q) $('i-prov').value = q; };
    $('i-salva').onclick = async () => {
      const prov = $('i-prov').value, chave = $('i-chave').value.trim(), modelo = $('i-modelo').value.trim();
      if (!chave && !P[prov].semChave) { $('i-quem').textContent = '⚠ Cole a chave.'; return; }
      const nova = L.iaLista().filter((x) => !(x.prov === prov && x.chave === chave)); nova.push({ prov, chave, modelo }); L.iaGuardarLista(nova);
      pintarIA(); $('i-msg').textContent = '⏳ Testando ' + P[prov].nome + '…';
      try { const r = await L.iaTestar({ prov, chave, modelo }); $('i-msg').innerHTML = '<span class="ok">✅ ' + E(P[prov].nome) + ' respondeu: ' + E(String(r).slice(0, 40)) + '</span>'; }
      catch (e) { $('i-msg').innerHTML = '<span class="ruim">⚠ ' + E(P[prov].nome) + ': ' + E(e.message) + ' (ficou guardada; se falhar, ele pula para a próxima)</span>'; }
    };
    sec.querySelectorAll('[data-tira]').forEach((b) => { b.onclick = () => { const n = L.iaLista(); n.splice(+b.dataset.tira, 1); L.iaGuardarLista(n); pintarIA(); }; });
    sec.querySelectorAll('[data-sobe]').forEach((b) => { b.onclick = () => { const n = L.iaLista(), i = +b.dataset.sobe; [n[i - 1], n[i]] = [n[i], n[i - 1]]; L.iaGuardarLista(n); pintarIA(); }; });
    sec.querySelectorAll('[data-tst]').forEach((b) => { b.onclick = async () => { const c = L.iaLista()[+b.dataset.tst]; $('i-msg').textContent = '⏳ Testando…'; try { const r = await L.iaTestar(c); $('i-msg').innerHTML = '<span class="ok">✅ ' + E(P[c.prov].nome) + ' respondeu: ' + E(String(r).slice(0, 40)) + '</span>'; } catch (e) { $('i-msg').innerHTML = '<span class="ruim">⚠ ' + E(P[c.prov].nome) + ': ' + E(e.message) + '</span>'; } }; });
  }

  // ── ⚛️ React ──
  let ultimoErro = '';
  window.addEventListener('message', (e) => {
    if (!e.data || e.data.lab !== 'erro') return;
    ultimoErro = e.data.t; $('r-erros').hidden = false; $('r-erros').textContent += '⚠ ' + e.data.t + '\n'; $('r-ia').hidden = !L.iaLigada();
  });
  $('r-rodar').onclick = async () => {
    $('r-erros').hidden = true; $('r-erros').textContent = ''; ultimoErro = ''; $('r-ia').hidden = true; $('r-msg').textContent = '⏳ Traduzindo o React…';
    try {
      const r = await L.montarReact();
      $('r-ver').srcdoc = r.html;
      $('r-msg').textContent = '✅ ' + r.n + ' arquivo(s) a partir de ' + r.entrada + (r.avisos.length ? ' · ' + r.avisos.length + ' aviso(s)' : '');
      if (r.avisos.length) { $('r-erros').hidden = false; $('r-erros').textContent = r.avisos.join('\n') + '\n'; }
    } catch (e) { $('r-msg').textContent = ''; $('r-erros').hidden = false; $('r-erros').textContent = '⚠ ' + e.message; ultimoErro = e.message; $('r-ia').hidden = !L.iaLigada(); }
  };
  $('r-ia').onclick = async () => {
    if (!ultimoErro) return; $('r-msg').textContent = '⏳ Perguntando para a IA…';
    try { const r = await L.iaChat([{ role: 'user', content: 'Erro ao rodar um app React no navegador:\n' + ultimoErro.slice(0, 2000) + '\n\nArquivos do projeto: ' + L.listar().slice(0, 80).join(', ') }], 'Explique em português do Brasil, bem simples, para quem não programa: o que o erro quer dizer e qual arquivo provavelmente precisa mudar. No máximo 6 linhas.'); $('r-erros').textContent += '\n🤖 ' + r + '\n'; $('r-msg').textContent = ''; }
    catch (e) { $('r-msg').textContent = '⚠ ' + e.message; }
  };

  // ── topo ──
  const abrir = () => $('f-abrir').click();
  $('b-mais').onclick = () => $('f-mais').click();
  $('f-mais').onchange = () => { const fs = [...$('f-mais').files]; $('f-mais').value = ''; L.adicionar(fs).catch((e) => L.aviso('⚠ ' + e.message, 'erro')); };
  $('b-abrir').onclick = abrir; $('b-abrir2').onclick = abrir;
  $('f-abrir').onchange = async () => { try { await L.abrirArquivos($('f-abrir').files); mostrarAba('ver'); } catch (e) { L.aviso('⚠ ' + e.message, 'erro'); } $('f-abrir').value = ''; };
  $('b-zip').onclick = () => L.baixarZip().catch((e) => L.aviso('⚠ ' + e.message, 'erro'));
  $('b-mandar').onclick = () => L.mandarZip().catch((e) => L.aviso('⚠ ' + e.message, 'erro'));
  let fecharArmado = false;
  $('b-fechar').onclick = async () => {
    if (!fecharArmado) { fecharArmado = true; $('b-fechar').textContent = 'Toque de novo para fechar'; setTimeout(() => { fecharArmado = false; $('b-fechar').textContent = '🗑'; }, 4000); L.aviso('Fechar apaga o projeto DESTE aparelho (baixe o ⬇ ZIP antes, se quiser guardar).'); return; }
    fecharArmado = false; $('b-fechar').textContent = '🗑'; const f = $('lv'); delete f.dataset.ok; f.removeAttribute('src'); f.removeAttribute('srcdoc'); await L.fechar(); L.aviso('🗑 Projeto fechado e limpo do aparelho.', 'ok');
  };
  $('b-voltar').onclick = () => { const r = L.voltarFoto(); if (r) L.aviso('↩ Voltei: ' + r, 'ok'); };
  // arrastar e soltar (no computador)
  document.addEventListener('dragover', (e) => e.preventDefault());
  document.addEventListener('drop', async (e) => { e.preventDefault(); if (e.dataTransfer.files.length) { try { await L.abrirArquivos(e.dataTransfer.files); mostrarAba('ver'); } catch (er) { L.aviso('⚠ ' + er.message, 'erro'); } } });

  // ── começar ──
  L.recuperar().then((ok) => { if (!ok) mostrarAba('ver'); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') (function(){return new Promise(function(){})})('sw.js').catch(() => {});
})(window.LAB);
