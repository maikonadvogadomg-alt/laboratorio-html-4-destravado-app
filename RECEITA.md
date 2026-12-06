# 🧬 Receita para recriar: 🧪 Laboratório HTML

_Gerada sem IA, lendo 21 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** 🧪 Laboratório HTML
- **Partes de código:** 15 (2 tela, 12 logica, 0 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** nenhuma

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-base.js         ← 🧪 Laboratório HTML — 01-base.js (05/12) O projeto aberto fica aqui: u (era js/01-base.js)
js/15-abrir.js        ← 🧪 Laboratório HTML — 02-abrir.js: 📥 abrir (HTML, vários arquivos ou  (era js/02-abrir.js)
js/20-consertar.js    ← 🧪 Laboratório HTML — 03-consertar.js · 🔧 CONSERTAR SOZINHO Olha o pr (era js/03-consertar.js)
js/25-dividir.js      ← 🧪 Laboratório HTML — 04-dividir.js · ✂️ HTML GRANDE → MÓDULOS Tira de (era js/04-dividir.js)
js/30-react.js        ← 🧪 Laboratório HTML — 05-react.js · ⚛️ VER UM PROJETO REACT FUNCIONAND (era js/05-react.js)
js/35-ia.js           ← 🧪 Laboratório HTML — 06-ia.js · 🤖 AS IAs (05/12-E) Cole QUALQUER cha (era js/06-ia.js)
js/40-procurar.js     ← 🧪 Laboratório HTML — 07-procurar.js · 🔎 PROCURAR E TROCAR em todos o (era js/07-procurar.js)
js/45-limpar.js       ← 🧪 Laboratório HTML — 08-limpar.js · 🧹 LIMPAR E BACKUP + ❓ AJUDA + ➕  (era js/08-limpar.js)
js/50-kit-organizar.js← organizar.py (faxina do celular, Termux) — embutido (era js/lib/kit-organizar.js)
js/55-leitor.js       ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era js/lib/leitor.js)
js/60-restaurador.js  ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era js/lib/restaurador.js)
js/65-laboratorio-visual.js← 🎯 Tocar e mudar (era ferramentas/laboratorio-visual.html)
js/70-inicio.js       ← 🧪 Laboratório HTML (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/01-base.js` | `js/10-base.js` | logica | 🧪 Laboratório HTML — 01-base.js (05/12) O projeto aberto fica aqui: uma lista de arquivos | — |
| 2 | `js/02-abrir.js` | `js/15-abrir.js` | logica | 🧪 Laboratório HTML — 02-abrir.js: 📥 abrir (HTML, vários arquivos ou ZIP) e ⬇ baixar o ZI | — |
| 3 | `js/03-consertar.js` | `js/20-consertar.js` | logica | 🧪 Laboratório HTML — 03-consertar.js · 🔧 CONSERTAR SOZINHO Olha o projeto inteiro e cons | — |
| 4 | `js/04-dividir.js` | `js/25-dividir.js` | logica | 🧪 Laboratório HTML — 04-dividir.js · ✂️ HTML GRANDE → MÓDULOS Tira de dentro do HTML, na  | — |
| 5 | `js/05-react.js` | `js/30-react.js` | logica | 🧪 Laboratório HTML — 05-react.js · ⚛️ VER UM PROJETO REACT FUNCIONANDO Sem instalar nada, | main.tsx |
| 6 | `js/06-ia.js` | `js/35-ia.js` | logica | 🧪 Laboratório HTML — 06-ia.js · 🤖 AS IAs (05/12-E) Cole QUALQUER chave: ele reconhece so | — |
| 7 | `js/07-procurar.js` | `js/40-procurar.js` | logica | 🧪 Laboratório HTML — 07-procurar.js · 🔎 PROCURAR E TROCAR em todos os arquivos Escreve o | — |
| 8 | `js/08-limpar.js` | `js/45-limpar.js` | logica | 🧪 Laboratório HTML — 08-limpar.js · 🧹 LIMPAR E BACKUP + ❓ AJUDA + ➕ PÔR ARQUIVOS (06/12- | — |
| 9 | `js/99-app.js` | css/app.css | logica | 🧪 Laboratório HTML — 99-app.js: liga as abas, os botões e a ferramenta 🎯 Tocar e mudar | — |
| 10 | `js/lib/kit-organizar.js` | `js/50-kit-organizar.js` | logica | organizar.py (faxina do celular, Termux) — embutido | — |
| 11 | `js/lib/leitor.js` | `js/55-leitor.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: leitor- | — |
| 12 | `js/lib/restaurador.js` | `js/60-restaurador.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 13 | `ferramentas/laboratorio-visual.html` | `js/65-laboratorio-visual.js` | tela | 🎯 Tocar e mudar | — |
| 14 | `css/app.css` | css/app.css | estilo | — | — |
| 15 | `index.html` | `js/70-inicio.js` | tela | 🧪 Laboratório HTML | manifest.json, icone.svg, app.css, jszip.min.js |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "🧪 Laboratório HTML" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-base.js` (era `js/01-base.js`, 69 linhas)

```text
Crie js/10-base.js. Ele faz: 🧪 Laboratório HTML — 01-base.js (05/12) O projeto aberto fica aqui: uma lista de arquivos (caminho → conteúdo). Guarda SÓ o projeto aberto no aparelho (para não perder se fechar); 🗑 Fechar o projeto apaga tudo do aparelho.
No app original ele tinha estas funções/partes: mudou, abrirDB, guardar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-abrir.js` (era `js/02-abrir.js`, 51 linhas)

```text
Crie js/15-abrir.js. Ele faz: 🧪 Laboratório HTML — 02-abrir.js: 📥 abrir (HTML, vários arquivos ou ZIP) e ⬇ baixar o ZIP. - Do ZIP saem sozinhos: node_modules, .git, dist/build e "zips dentro do zip". - Ao baixar, o .env (senhas) NUNCA vai junto.
No app original ele tinha estas funções/partes: deZip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-consertar.js` (era `js/03-consertar.js`, 86 linhas)

```text
Crie js/20-consertar.js. Ele faz: 🧪 Laboratório HTML — 03-consertar.js · 🔧 CONSERTAR SOZINHO Olha o projeto inteiro e conserta o que dá sem perguntar nada técnico: 🧷 tela firme (sem zoom, sem escorregar, sem chiclete) em cada HTML 🔤 acentos (charset) e língua (pt-BR) que faltam.
No app original ele tinha estas funções/partes: ehReact, cabeca, resolver.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-dividir.js` (era `js/04-dividir.js`, 49 linhas)

```text
Crie js/25-dividir.js. Ele faz: 🧪 Laboratório HTML — 04-dividir.js · ✂️ HTML GRANDE → MÓDULOS Tira de dentro do HTML, na MESMA ordem: - cada <style> → css/<nome>-N.css  (e põe <link> no lugar) - cada <script> comum → js/<nome>-N.js  (e põe <script src> no lugar).
No app original ele tinha estas funções/partes: livre.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-react.js` (era `js/05-react.js`, 92 linhas)

```text
Crie js/30-react.js. Ele faz: 🧪 Laboratório HTML — 05-react.js · ⚛️ VER UM PROJETO REACT FUNCIONANDO Sem instalar nada, sem servidor, sem "npm": 1) acha a entrada (o <script type="module" src="/src/main.tsx"> do index.html, ou src/main.tsx, src/index.jsx…);.
No app original ele tinha estas funções/partes: carregarBabel, pacote, versoes, limpaV, urlDePacote, acharArquivo, resolverImport, entrada, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-ia.js` (era `js/06-ia.js`, 98 linhas)

```text
Crie js/35-ia.js. Ele faz: 🧪 Laboratório HTML — 06-ia.js · 🤖 AS IAs (05/12-E) Cole QUALQUER chave: ele reconhece sozinho de quem é (pelo começo dela). Guarda várias. A 1ª é a principal; se ela falhar (sem crédito, fora do ar, bloqueada), tenta a próxima sozinho.
No app original ele tinha estas funções/partes: ler, gravar, uma.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-procurar.js` (era `js/07-procurar.js`, 55 linhas)

```text
Crie js/40-procurar.js. Ele faz: 🧪 Laboratório HTML — 07-procurar.js · 🔎 PROCURAR E TROCAR em todos os arquivos Escreve o que procurar → vê onde aparece (arquivo, linha, um pedacinho) → escreve pelo que trocar → "Trocar todos". Antes tira uma foto: ↩ Desfazer volta.
No app original ele tinha estas funções/partes: achar, procurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-limpar.js` (era `js/08-limpar.js`, 88 linhas)

```text
Crie js/45-limpar.js. Ele faz: 🧪 Laboratório HTML — 08-limpar.js · 🧹 LIMPAR E BACKUP + ❓ AJUDA + ➕ PÔR ARQUIVOS (06/12-B) 🧹 aba "Limpar": ♻️ ler/restaurar backups · 📖 leitor universal · 🧹 limpar o cache daqui · 📱 faxina do celular (Termux) — nada é apagado sozinho ➕ no topo: põe mais arquivos DENTRO do projeto aberto (sem trocar o projeto).
No app original ele tinha estas funções/partes: baixar, tenta, ferramenta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-kit-organizar.js` (era `js/lib/kit-organizar.js`, 3 linhas)

```text
Crie js/50-kit-organizar.js. Ele faz: organizar.py (faxina do celular, Termux) — embutido.
No app original ele tinha estas funções/partes: tipo_de, humano, onde, prioridade, ler_log, gravar_log, dentro, mover, resumo_hash, examinar, separar, arrumar_download, desfazer, revisar_info, apagar_copias, Pagina, log_message, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-leitor.js` (era `js/lib/leitor.js`, 3 linhas)

```text
Crie js/55-leitor.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: leitor-universal.html.
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-restaurador.js` (era `js/lib/restaurador.js`, 3 linhas)

```text
Crie js/60-restaurador.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-laboratorio-visual.js` (era `ferramentas/laboratorio-visual.html`, 449 linhas)

```text
Crie js/65-laboratorio-visual.js. Ele faz: 🎯 Tocar e mudar.
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-inicio.js` (era `index.html`, 82 linhas)

```text
Crie js/70-inicio.js. Ele faz: 🧪 Laboratório HTML.
Ele usa o que já foi criado em: js/10-base.js, js/15-abrir.js, js/20-consertar.js, js/25-dividir.js, js/30-react.js, js/35-ia.js, js/40-procurar.js, js/60-restaurador.js, js/55-leitor.js, js/50-kit-organizar.js, js/45-limpar.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-base.js, js/15-abrir.js, js/20-consertar.js, js/25-dividir.js, js/30-react.js, js/35-ia.js, js/40-procurar.js, js/45-limpar.js, js/50-kit-organizar.js, js/55-leitor.js, js/60-restaurador.js, js/65-laboratorio-visual.js, js/70-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
