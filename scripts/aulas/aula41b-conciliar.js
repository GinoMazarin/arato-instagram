// Aula 41, parte B (falas 8–14): conciliação do extrato já importado (Histórico → Ver conciliação; "Vincular" na linha de R$ 2.400,00
// é clicado antes de inicioUtil, porque a parte A já mostra esse clique). Busca "Armazém" → marca o título → ✓ Baixar e Conciliar;
// tarifa R$ 45,90 → + Tesouraria → OG Tarifas bancárias → "Fazer o mesmo sempre" → Salvar e Conciliar → Posição Bancária.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '11.65,5.43,6.97,8.62,3.32,6.77,7.44').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => { const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 }); try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } const resto = DUR[i - 8] * 1000 + 500 - (Date.now() - ini); if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`); };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const DOCK = t => V(p.getByText(t, { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const shot = n => p.screenshot({ path: `${SAIDA}/aula41b-${n}.png` });

  await p.goto('https://web.arato.agr.br/financeiro/conciliacao', { waitUntil: 'networkidle' }); await pausa(p, 3000);
  await V(p.getByText(/^Histórico \(/)).click(); await pausa(p, 1500);
  const lin = p.locator('div, tr').filter({ hasText: /12\/12\/2026 a 12\/12\/2026/ }).filter({ has: p.getByText('Ver conciliação', { exact: true }) }).last();
  await lin.getByText('Ver conciliação', { exact: true }).click(); await pausa(p, 3000);
  await V(p.getByRole('button', { name: 'Vincular', exact: true })).click(); await pausa(p, 1200);
  await p.mouse.move(700, 600); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(8, async () => { const busca = V(p.getByPlaceholder(/Buscar fornecedor, descrição ou valor/)); await clicar(p, busca, 400); await busca.pressSequentially('Armazém', { delay: 100 }); await pausa(p, 1800);
    const alvo = V(p.getByText('Armazém Geral Exemplo Ltda', { exact: true })); const c = alvo.locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first();
    await moverPara(p, c); await c.check(); await pausa(p, 1200); await tenta(p.getByText(/Diferença R\$ 0,00/)); await pausa(p, 1500);
    await clicar(p, V(p.getByRole('button', { name: /Baixar e Conciliar/ })), 600); await pausa(p, 1000); const ov = m(); if (await ov.isVisible().catch(() => false) && /Confirm/.test(await ov.innerText())) { const cc = V(ov.getByRole('button', { name: /Confirmar/ })); if (await cc.count()) { await moverPara(p, cc); await cc.click({ force: true }); } } await pausa(p, 1200); await shot('vinculado'); });
  await fala(9, async () => { const r = V(p.locator('tr, div').filter({ hasText: /TARIFA PACOTE/ }).filter({ has: p.getByRole('button', { name: /Tesouraria/ }) }).last()); await tenta(r.getByText(/TARIFA PACOTE/)); await pausa(p, 1000); await clicar(p, r.getByRole('button', { name: /Tesouraria/ }).first(), 500); });
  await fala(10, async () => { await pausa(p, 900); await tenta(m().getByText(/45,90/).first()); await pausa(p, 1000); await tenta(m().getByText('Taxa Bancária').first()); await pausa(p, 800);
    const og = V(m().getByText(/TARIFAS BANCÁRIAS/)); if (await og.count()) await moverPara(p, og); else { await clicar(p, V(m().getByText('Selecionar operação…')), 400); await p.keyboard.type('tarifas banc', { delay: 60 }); await pausa(p, 700); await clicar(p, V(p.getByText(/TARIFAS BANCÁRIAS/)), 400); } });
  await fala(11, async () => { const txt = V(m().getByText(/Fazer o mesmo sempre/)); const ck = txt.locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first(); await moverPara(p, ck); if (!(await ck.isChecked())) await ck.check(); await pausa(p, 1200); await shot('tesouraria');
    await clicar(p, V(m().getByRole('button', { name: /Salvar e Conciliar/ })), 600); await pausa(p, 1500); const ov = m(); if (await ov.isVisible().catch(() => false) && /Confirm/.test(await ov.innerText())) { const cc = V(ov.getByRole('button', { name: /Confirmar/ })); if (await cc.count()) await cc.click({ force: true }); } });
  await fala(12, async () => { await pausa(p, 1000); await shot('conciliado'); await tenta(p.getByText(/conciliadas/).first()); });
  await fala(13, async () => { await fecha(); await clicar(p, DOCK('Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios Financeiros'), 300); await pausa(p, 500); await clicar(p, dlg('Posição Bancária'), 300); });
  await fala(14, async () => { await pausa(p, 1200); await fecha(); await tenta(p.getByText('Sicredi Conta Movimento').last()); await pausa(p, 1500); await tenta(p.getByText(/Saldo Atual/).first()); await pausa(p, 1200); await tenta(p.getByText(/Saldo Projetado/).first()); });
  await shot('final');
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula41b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
