/* =========================================================================
   🧪 Laboratório HTML — 04-dividir.js · ✂️ HTML GRANDE → MÓDULOS
   Tira de dentro do HTML, na MESMA ordem:
   - cada <style> → css/<nome>-N.css  (e põe <link> no lugar)
   - cada <script> comum → js/<nome>-N.js  (e põe <script src> no lugar)
   Não mexe em: <script type="module">, importmap, JSON, scripts minúsculos.
   O app continua igual — só fica em pedaços que dá para mexer e mandar para a IA.
   Antes tira uma foto: ↩ Desfazer volta o HTML inteiro.
   ========================================================================= */
(function (L) {
  'use strict';
  L.dividir = (caminho) => {
    const s = L.ler(caminho); if (s == null) throw new Error('Não achei ' + caminho);
    const base = caminho.split('/').pop().replace(/\.html?$/i, '').replace(/[^\w-]+/g, '-') || 'pagina';
    const pasta = caminho.includes('/') ? caminho.split('/').slice(0, -1).join('/') + '/' : '';
    let nCss = 0, nJs = 0; const novos = [];
    const livre = (p) => { let q = p, i = 2; while (L.existe(q) || novos.includes(q)) q = p.replace(/(\.\w+)$/, '-' + i++ + '$1'); return q; };
    L.foto('Antes do ✂️ Dividir ' + caminho);
    // uma passada só, na ordem da página: um <style> escrito DENTRO de um script fica onde está
    const saida = s.replace(/<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, (todo, tag, attrs, corpo) => {
      attrs = attrs || '';
      if (/^style$/i.test(tag)) {
        if (corpo.trim().length < 300 || /id=["']tela-firme["']/.test(attrs)) return todo;
        const p = livre(pasta + 'css/' + base + '-' + (++nCss) + '.css'); novos.push(p); L.escrever(p, corpo.replace(/^\n/, ''), true);
        const media = /media=["'][^"']*["']/i.exec(attrs);
        return '<link rel="stylesheet" href="' + p.slice(pasta.length) + '"' + (media ? ' ' + media[0] : '') + '>';
      }
      if (/\ssrc=/i.test(attrs) || corpo.trim().length < 300) return todo;
      const tipo = /type=["']([^"']+)["']/i.exec(attrs); if (tipo && !/^(text|application)\/javascript$/i.test(tipo[1])) return todo;
      const p = livre(pasta + 'js/' + base + '-' + (++nJs) + '.js'); novos.push(p);
      L.escrever(p, corpo.replace(/^\n/, ''), true);
      return '<script src="' + p.slice(pasta.length) + '"' + attrs.replace(/\s+$/, '') + '></script>';
    });
    if (!novos.length) { L.voltarFoto(); return { novos: [], antes: s.length, depois: s.length }; }
    L.escrever(caminho, saida, true); L.mudou('dividir');
    return { novos, antes: s.length, depois: saida.length };
  };
  // 🔗 JUNTAR (06/12): o contrário — css e js do projeto voltam para dentro de 1 HTML (…-unico.html)
  L.juntar = (caminho) => {
    let s = L.ler(caminho); if (s == null) throw new Error('Não achei ' + caminho);
    let n = 0;
    s = s.replace(/<link\b[^>]*rel=["']?stylesheet[^>]*>/gi, (tag) => { const h = (/href=["']([^"']+)/i.exec(tag) || [])[1]; if (!h || /^(https?:)?\/\//.test(h)) return tag; const t = L.ler(L.resolver(caminho, h)); if (t == null) return tag; n++; return '<style>\n' + t + '\n</style>'; });
    s = s.replace(/(<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>)\s*<\/script>/gi, (tudo, abre, src) => { if (/^(https?:)?\/\//.test(src)) return tudo; const t = L.ler(L.resolver(caminho, src)); if (t == null) return tudo; n++; return abre.replace(/\s*\bsrc=["'][^"']+["']/, '') + '\n' + t.replace(/<\/script/gi, '<\\/script') + '\n</script>'; });
    const saida = caminho.replace(/\.html?$/i, '') + '-unico.html';
    L.escrever(saida, s, true); L.mudou('juntar');
    return { saida, n };
  };
})(window.LAB);
