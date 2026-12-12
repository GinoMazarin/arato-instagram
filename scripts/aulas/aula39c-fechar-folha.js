// Aula 39, parte C: Folha de Pagamento → linha Dez/2026 (Rascunho) → Fechar Folha → Confirmar; depois o resultado.
// Navegação e filtro do empregador antes de inicioUtil (cortados). Gravar com LANG=pt_BR.UTF-8.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '10.10,8').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => { d.accept(); });
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => { const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 }); try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini); if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`); };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  await p.goto('https://web.arato.agr.br/financeiro/folha', { waitUntil: 'networkidle' }); await pausa(p, 3500);
  await escolher(p, V(p.locator('select').filter({ hasText: 'Todos os empregadores' })), { label: 'Agropecuária Boa Esperança' }, 2500).catch(() => {});
  await p.mouse.move(900, 700); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;
  const linha = () => V(p.locator('tr').filter({ hasText: 'Dez/2026' }));
  await fala(1, async () => { await tenta(linha().getByText('Rascunho')); await pausa(p, 1500); await tenta(linha().getByText(/7\.300,00/)); await pausa(p, 1000); await tenta(linha().getByText(/1\.956,40/)); await pausa(p, 1200);
    await clicar(p, linha().getByRole('button', { name: 'Fechar Folha' }), 600); await pausa(p, 900);
    const ov = p.locator('[data-arato-overlay="true"]').last(); if (await ov.count()) { avisos.push('OV: ' + (await ov.innerText()).replace(/\n+/g, ' | ').slice(0, 250)); const c = V(ov.getByRole('button', { name: /Confirmar|Fechar/ })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } } });
  await fala(2, async () => { await pausa(p, 2000); await tenta(linha().locator('td').nth(6)); });
  await p.screenshot({ path: `${SAIDA}/aula39c-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39c-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
