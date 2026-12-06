/* =========================================================================
   🧪 Laboratório HTML — 08-limpar.js · 🧹 LIMPAR E BACKUP + ❓ AJUDA + ➕ PÔR ARQUIVOS (06/12-B)
   🧹 aba "Limpar": ♻️ ler/restaurar backups · 📖 leitor universal · 🧹 limpar o cache daqui
                    · 📱 faxina do celular (Termux) — nada é apagado sozinho
   ➕ no topo: põe mais arquivos DENTRO do projeto aberto (sem trocar o projeto)
   ❓ aba "Ajuda": o que cada aba faz, curtinho
   As ferramentas de backup são as do Caça-Bug (em JS) e abrem por cima, sem página separada.
   Funciona sem projeto aberto.
   ========================================================================= */
(function (L) {
  'use strict';
  const $ = (i) => document.getElementById(i);
  const E = L.esc;

  // ── abrir uma ferramenta do Caça-Bug (window.CB_FERRAMENTAS) por cima ──
  const KIT = '<style id="tela-firme">html,body{overscroll-behavior:none}</style><script>(function(){var H;try{H=parent.LAB}catch(e){}if(!H||!H.baixar)return;' +
    'function baixar(n,d){var b=(d&&typeof d.size==="number"&&typeof d.slice==="function")?d:new Blob([d]);H.baixar(n||"arquivo",b);}' +
    'var G={},C=URL.createObjectURL;URL.createObjectURL=function(o){var u=C.apply(URL,arguments);try{if(o&&typeof o.size==="number")G[u]=o;}catch(e){}return u;};' +
    'function tenta(a){var h=a.href||"";if(!a.hasAttribute("download"))return false;var n=a.getAttribute("download")||h.split("/").pop()||"arquivo";' +
    'if(G[h]){baixar(n,G[h]);return true;}if(h.indexOf("data:")===0){fetch(h).then(function(r){return r.blob();}).then(function(b){baixar(n,b);});return true;}return false;}' +
    'var K=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(tenta(this))return;return K.apply(this,arguments);};' +
    'document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[download]");if(a&&tenta(a)){e.preventDefault();e.stopPropagation();}},true);' +
    '})();<\/script>';
  function ferramenta(id) {
    const f = (window.CB_FERRAMENTAS || []).find((x) => x.id === id);
    if (!f) { L.aviso('⚠ A ferramenta não veio junto nesta versão.', 'erro'); return; }
    const w = document.createElement('div');
    w.style.cssText = 'position:fixed;inset:0;z-index:9000;background:var(--bg,#14171c);display:flex;flex-direction:column;overscroll-behavior:none';
    w.innerHTML = '<div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--bd,#2a2f37)"><b style="flex:1">' + E(f.icone + ' ' + f.nome) + '</b><button class="bt" data-x>✕ Fechar</button></div><iframe style="flex:1;border:0;width:100%;background:#fff" allow="clipboard-read; clipboard-write"></iframe>';
    let h = f.html; const i = h.search(/<head[^>]*>/i);
    h = i < 0 ? KIT + h : h.slice(0, h.indexOf('>', i) + 1) + KIT + h.slice(h.indexOf('>', i) + 1);
    w.querySelector('iframe').srcdoc = h;
    w.querySelector('[data-x]').onclick = () => w.remove();
    document.body.appendChild(w);
  }
  L.ferramenta = ferramenta;

  const CMD_FAXINA = 'termux-setup-storage; command -v python >/dev/null || pkg install -y python; python ~/storage/downloads/organizar.py';
  L.pintarLimpar = (sec) => {
    sec.innerHTML =
      '<div class="cx"><h3>♻️ Backups</h3><p class="mut">Abre backup de qualquer app (.json, .zip) e devolve no formato certo.</p>' +
      '<button class="bt f" id="l-rest">♻️ Ler / restaurar backup</button> <button class="bt" id="l-leitor">📖 Leitor universal</button></div>' +
      '<div class="cx"><h3>🧹 Projeto</h3><p class="mut">Destravar o rolar e desligar o cache: aba 🔧 Consertar.</p>' +
      '<button class="bt" id="l-ir-consertar">🔧 Ir para Consertar</button></div>' +
      '<div class="cx"><h3>🧹 Cache daqui</h3><p class="mut">Apaga só cópias guardadas. Não apaga projeto nem chaves.</p><button class="bt" id="l-cache">🧹 Limpar o cache</button> <span id="l-cache-m" class="mut"></span></div>' +
      '<div class="cx"><h3>📱 Faxina do celular</h3><p class="mut">No Termux. Mostra o que ocupa espaço e acha repetidos. <b>Não apaga nada sozinho.</b></p>' +
      '<ol class="mut"><li>Baixe o organizador (vai para Downloads).</li><li>Copie o comando e cole no Termux.</li></ol>' +
      '<button class="bt f" id="l-baixar-org">⬇ Baixar o organizador</button> <button class="bt" id="l-copiar-org">📋 Copiar o comando</button>' +
      '<p class="mut" style="margin-top:8px">Sem Termux: Configurações → Apps → Chrome / Arquivos → Armazenamento → <b>Limpar cache</b> (não "limpar dados").</p></div>';
    $('l-rest').onclick = () => ferramenta('restaurador');
    $('l-leitor').onclick = () => ferramenta('leitor');
    $('l-ir-consertar').onclick = () => document.querySelector('[data-aba="consertar"]').click();
    $('l-cache').onclick = async () => {
      let sw = 0, c = 0;
      try { if ('serviceWorker' in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) { await r.unregister(); sw++; } } catch (e) {}
      try { if (window.caches) for (const k of await caches.keys()) { await caches.delete(k); c++; } } catch (e) {}
      $('l-cache-m').textContent = '✅ ' + c + ' cache(s) e ' + sw + ' service worker(s) apagados.';
    };
    $('l-baixar-org').onclick = () => { if (!window.KIT_ORGANIZAR) return L.aviso('⚠ O organizador não veio junto.', 'erro'); L.baixar('organizar.py', new Blob([window.KIT_ORGANIZAR], { type: 'text/x-python' })); };
    $('l-copiar-org').onclick = async () => { try { await navigator.clipboard.writeText(CMD_FAXINA); L.aviso('📋 Comando copiado. Cole no Termux.', 'ok'); } catch (e) { prompt('Copie:', CMD_FAXINA); } };
  };

  L.pintarAjuda = (sec) => {
    sec.innerHTML = '<div class="cx"><h3>❓ Como usar</h3><ul class="lista">' +
      '<li><b>📥 Abrir</b>: um HTML ou ZIP. <b>➕</b>: põe mais arquivos no projeto aberto.</li>' +
      '<li><b>🎯 Ver e mudar</b>: o app funcionando. Toque em cima de algo para mudar texto, <b>cor</b>, tamanho, lugar.</li>' +
      '<li><b>🔧 Consertar</b>: sem zoom, sem chiclete, rola normal, não enche o cache, acentos, restos da Replit.</li>' +
      '<li><b>✂️ Dividir / 🔗 Juntar</b>: HTML grande em pedaços (para a IA gastar menos) e de volta.</li>' +
      '<li><b>🔎 Procurar e trocar</b>: muda uma palavra no projeto todo.</li>' +
      '<li><b>🧹 Limpar</b>: backups, cache e faxina do celular.</li>' +
      '<li><b>⬇ ZIP</b>: baixa o projeto (sem senhas). <b>↩ Desfazer</b>: volta o último conserto.</li>' +
      '<li><b>No computador</b>: abra este mesmo arquivo no Chrome ou no Edge.</li></ul></div>';
  };

  // ➕ pôr arquivos no projeto aberto
  L.adicionar = async (lista) => {
    const arqs = [...lista]; if (!arqs.length) return;
    if (!L.P.nome) return L.abrirArquivos(arqs);
    L.foto('Antes do ➕');
    let n = 0;
    for (const a of arqs) {
      const p = (a.webkitRelativePath || a.name).split('/').slice(a.webkitRelativePath ? 1 : 0).join('/') || a.name;
      L.escrever(p, L.ehTexto(p) ? await a.text() : new Uint8Array(await a.arrayBuffer()), true); n++;
    }
    L.mudou('adicionar'); L.aviso('➕ ' + n + ' arquivo(s) no projeto.', 'ok');
  };
})(window.LAB);
