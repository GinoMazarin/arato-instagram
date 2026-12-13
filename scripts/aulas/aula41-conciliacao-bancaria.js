// Aula 41: conciliação bancária e posição bancária. Financeiro → Tesouraria → Conciliação Bancária → conta Sicredi Conta Movimento
// (fictícia, Aula 09) → Importar OFX (dados/extrato-sicredi-exemplo-dez2026.ofx, fictício: boleto Armazém Geral Exemplo R$ 2.400,00 e
// tarifa R$ 45,90) → Revisar → Vincular o boleto ao título 64089 (busca "Armazém") → tarifa por + Tesouraria (OG 2.02.01.01.002 Tarifas
// bancárias, regra "fazer o mesmo sempre") → Salvar e Conciliar → Relatórios Financeiros → Posição Bancária. Gravar com LANG=pt_BR.UTF-8.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.03,1.57,1.78,1.85,11.13,8.83,9.90,8.28,5.43,6.97,8.62,3.32,6.77,7.44').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const OFX = `${__dirname}/dados/extrato-sicredi-exemplo-dez2026.ofx`;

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
  const DOCK = t => V(p.getByText(t, { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const shot = n => p.screenshot({ path: `${SAIDA}/aula41-${n}.png` });
  const botoes = async () => (await p.getByRole('button').filter({ visible: true }).allInnerTexts()).filter(x => x.trim()).join(' / ').slice(0, 400);
  const linhaExt = re => V(p.locator('tr, [role=row], div').filter({ hasText: re }).filter({ has: p.getByRole('button', { name: /Vincular/ }) }).last());

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, DOCK('Financeiro')); });
  await fala(2, async () => { await clicar(p, DOCK('Financeiro'), 400); });
  await fala(3, async () => { await clicar(p, dlg('Tesouraria'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Conciliação Bancária'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); const sc = V(p.locator('select').filter({ hasText: 'Sicredi Conta Movimento' })); const v = await sc.evaluate(e => [...e.options].find(o => /Sicredi Conta Movimento/.test(o.text)).value); await escolher(p, sc, v, 1500);
    await moverPara(p, V(p.getByText('Importar OFX', { exact: true }))); await pausa(p, 2500); await p.locator('input[type=file]').first().setInputFiles(OFX); });
  await fala(6, async () => { await pausa(p, 2500); await shot('resumo'); await tenta(m().getByText(/conciliadas por regra/)); await pausa(p, 900); await tenta(m().getByText(/^pendentes$/)); await pausa(p, 900); await clicar(p, V(m().getByRole('button', { name: 'Revisar' })), 600); });
  await fala(7, async () => { await pausa(p, 1200); await tenta(p.getByText(/^Extrato OFX/).first()); await pausa(p, 1500); await tenta(p.getByText(/^CP\/CR abertos/).first()); await pausa(p, 1500);
    const r = linhaExt(/2\.400,00/); await clicar(p, r.getByRole('button', { name: /Vincular/ }).first(), 800); await pausa(p, 1200); await shot('vincular'); avisos.push('apos vincular: ' + await botoes()); });
  await fala(8, async () => { const busca = V(p.getByPlaceholder(/Buscar fornecedor, descrição ou valor/)); await clicar(p, busca, 400); await busca.pressSequentially('Armazém', { delay: 90 }); await pausa(p, 1800); await shot('busca');
    const alvo = V(p.locator('tr').filter({ hasText: /Armaz/ }).filter({ hasText: /2\.400,00/ })); if (await alvo.count()) { await clicar(p, alvo, 600); await pausa(p, 1200); } else avisos.push('sem linha Armazém à esquerda');
    const ov = m(); if (await ov.count() && await ov.isVisible().catch(() => false)) { avisos.push('ov: ' + (await ov.innerText()).replace(/\n+/g, ' | ').slice(0, 200)); const c = V(ov.getByRole('button', { name: /Confirmar|Conciliar|Vincular/ })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } }
    else { const c = V(p.getByRole('button', { name: /Conciliar|Confirmar vínculo|Vincular selecionado/ })); if (await c.count()) await clicar(p, c, 500); }
    await shot('vinculado'); avisos.push('apos conciliar: ' + await botoes()); });
  await fala(9, async () => { const r = linhaExt(/45,90/); await tenta(r.getByText(/TARIFA/)); await pausa(p, 1200); await clicar(p, r.getByRole('button', { name: /Tesouraria/ }).first(), 600); });
  await fala(10, async () => { await pausa(p, 900); await tenta(m().getByText(/45,90/).first()); await pausa(p, 900); await clicar(p, V(m().getByText('Selecionar operação…')), 400); await p.keyboard.type('tarifas banc', { delay: 60 }); await pausa(p, 700);
    const o = p.getByText('2.02.01.01.002 · TARIFAS BANCÁRIAS', { exact: true }).filter({ visible: true }); if (await o.count()) await clicar(p, o.first(), 500); else avisos.push('sem OG tarifas'); });
  await fala(11, async () => { const ck = V(m().locator('label, div').filter({ hasText: /^Fazer o mesmo sempre/ }).locator('input[type=checkbox]')); if (await ck.count()) { if (!(await ck.isChecked())) await clicar(p, ck, 600); else await moverPara(p, ck); } else avisos.push('sem checkbox regra'); await pausa(p, 1200); await shot('tesouraria');
    await clicar(p, V(m().getByRole('button', { name: /Salvar e Conciliar/ })), 600); await pausa(p, 1500); const ov = m(); if (await ov.isVisible().catch(() => false) && /Confirm/.test(await ov.innerText())) { const c = V(ov.getByRole('button', { name: /Confirmar/ })); if (await c.count()) await c.click({ force: true }); } });
  await fala(12, async () => { await pausa(p, 1000); await shot('conciliado'); await tenta(p.getByText(/conciliadas/).first()); });
  await fala(13, async () => { await clicar(p, DOCK('Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios Financeiros'), 300); await pausa(p, 500); await clicar(p, dlg('Posição Bancária'), 300); });
  await fala(14, async () => { await pausa(p, 1200); await fecha(); const r = V(p.locator('tr').filter({ hasText: 'Sicredi Conta Movimento' })); await tenta(r.getByText('Sicredi Conta Movimento')); await pausa(p, 1500); await tenta(p.getByText('Saldo Atual', { exact: true }).first()); await pausa(p, 1200); await tenta(p.getByText('Saldo Projetado', { exact: true }).first()); });
  await shot('final');
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula41-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
