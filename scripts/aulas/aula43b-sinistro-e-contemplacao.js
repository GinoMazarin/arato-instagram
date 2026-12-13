// Aula 43b: sinistro e contemplação. Seguros / Apólices → Sinistro na apólice 100.000.123-4: ocorrência 10/12/2026, comunicação 11/12/2026,
// "Incêndio no motor do Trator 01…", R$ 85.000,00, protocolo SIN-2026-0457, Em Análise → Salvar. Consórcios → Contemplar (Cota 0123):
// 12/12/2026, sorteio (sem lance), "Colheitadeira Exemplo CX 7.90, ano 2026", Sicredi Conta Movimento → Confirmar (crédito R$ 800.000,00).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.69,1.57,2.43,2.27,2.74,10.37,11.10,9.01,6.09,3.53,11.78,8.83,5.17').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Registrar Sinistro|Registrar Contemplação/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula43b-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;



  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Complemento Financeiro')); await clicar(p, dlg('Complemento Financeiro'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Seguros / Apólices'), 300); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 600); await tenta(p.getByText('100.000.123-4').first()); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: 'Sinistro', exact: true })), 700); });
  await fala(6, async () => {
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '10122026', 300, 80); await digita(m().getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '11122026', 300, 80);
    await digita(V(m().locator('textarea')), 'Incêndio no motor do Trator 01 durante o preparo do solo', 300, 35);
  });
  await fala(7, async () => {
    await digita(V(m().getByPlaceholder('0,00')), '85000,00', 300, 80);
    await digita(V(m().locator('xpath=.//*[normalize-space(text())="Nº Protocolo"]/following::input[1]')), 'SIN-2026-0457', 300, 60);
    await sel(V(m().locator('select').filter({ hasText: 'Em Análise' })), 'Em Análise', 500); await shot('sinistro');
    await clicar(p, V(m().getByRole('button', { name: 'Salvar Sinistro' })), 500); await conf();
  });
  await fala(8, async () => { await pausa(p, 600); await clicar(p, V(p.getByText('Sinistros', { exact: true })), 1000); await tenta(p.getByText('SIN-2026-0457').first()); await pausa(p, 1000); await tenta(p.getByText(/85\.000,00/).first()); await shot('lista-sin'); });
  await fala(9, async () => { await p.mouse.move(700, 300); await clicar(p, FIN(), 300); await pausa(p, 500); await clicar(p, dlg('Complemento Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Consórcios'), 300); await pausa(p, 800); await fecha(); });
  await fala(10, async () => { await pausa(p, 600); await tenta(p.getByText(/Consórcio Exemplo — Cota 0123/).first()); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: 'Contemplar', exact: true })), 700); });
  await fala(11, async () => { await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '12122026', 300, 80); await tenta(m().getByRole('button', { name: /\+ Lance/ })); await pausa(p, 1500);
    await digita(V(m().getByPlaceholder(/Ex\.: John Deere 5075E/)), 'Colheitadeira Exemplo CX 7.90, ano 2026', 300, 40); });
  await fala(12, async () => { await sel(V(m().locator('select').filter({ hasText: 'Selecione a conta' })), 'Sicredi Conta Movimento — Sicredi', 700); await tenta(m().getByText(/Será lançado um crédito/)); await pausa(p, 1200); await shot('contemplar');
    await clicar(p, V(m().getByRole('button', { name: 'Confirmar Contemplação' })), 500); await conf(); });
  await fala(13, async () => { await pausa(p, 1000); await tenta(p.getByText(/Contemplado/).first()); await pausa(p, 1200); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula43b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
