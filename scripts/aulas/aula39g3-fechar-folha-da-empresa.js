// Aula 39g, parte C: Folha de Pagamento → Dez/2026 (2 empregadores) → Ver empregadores → linha Transportes Boa Esperança →
// Fechar Folha → Confirmar. Começa já na tela da folha. Locução: fala 9 da parte B (audio39g2/f9).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '11.18').split(',').map(Number);
const SALVAR = process.env.SALVAR !== '0';
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/financeiro/folha', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const sub = () => V(p.locator('tr').filter({ hasText: 'Transportes Boa Esperança' }).filter({ hasText: 'Rascunho' }));
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await clicar(p, V(p.getByRole('button', { name: /Ver empregadores/ })), 500); await pausa(p, 1000);
    await tenta(sub().locator('td').nth(3)); await pausa(p, 900); await tenta(sub().locator('td').nth(4)); await pausa(p, 900); await tenta(sub().locator('td').nth(5)); await pausa(p, 900);
    await clicar(p, V(sub().getByRole('button', { name: 'Fechar Folha' })), 600); await pausa(p, 900);
    const c = p.getByRole('button', { name: /^(Confirmar|Fechar Folha|Fechar)$/ }).filter({ visible: true }); const ov = p.locator('[data-arato-overlay="true"]').filter({ visible: true }).last();
    if (await ov.count()) { avisos.push('OV: ' + (await ov.innerText()).replace(/\n+/g, ' | ').slice(0, 200)); const b2 = V(ov.getByRole('button', { name: /^(Confirmar|Fechar Folha|Fechar)$/ })); if (await b2.count()) { await moverPara(p, b2); await b2.click({ force: true }); } } await pausa(p, 1500);
    await tenta(V(p.locator('tr').filter({ hasText: 'Transportes Boa Esperança' })).locator('td').nth(6)); });
  await pausa(p, 1500);
  await p.screenshot({ path: `${SAIDA}/aula39g3-final.png` });
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39g3-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
