// Aula 49: parceria agrícola e IBS/CBS. Fiscal → Obrigações → Parcerias & Grupos → + Nova Parceria: "Parceria Soja Gleba Sul 2026/2027",
// Parceria Agrícola, 01/09/2026–31/08/2027, Centralizado; Agropecuária Boa Esperança 70% (máquinas, emite NF-e) + José Antônio Ribeiro
// (fictício, CPF 111.444.777-35) 30% (entra com a terra) → Salvar Parceria. IBS / CBS — 2027: Visão Geral, Calculadora (R$ 5 mi / R$ 2 mi),
// Agro — Reduções, Cronograma.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.07,1.54,1.88,2.27,6.97,13.84,11.18,9.20,2.51,7.31,9.74,10.08,9.74').split(',').map(Number);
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
  const FIS = () => p.getByText('Fiscal', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.getByText('Nova Parceria Agrícola', { exact: true }).locator('xpath=ancestor::*[.//button[normalize-space()="Salvar Parceria"]][1]');
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula49-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;






  const obr = async item => { await p.mouse.move(700, 300); await clicar(p, FIS(), 300); await pausa(p, 500); await clicar(p, dlg('Obrigações'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Obrigações')); await clicar(p, dlg('Obrigações'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Parcerias & Grupos'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 800); for (const a of ['Parcerias Agrícolas', 'Grupos Econômicos', 'Apuração & SPED']) { await tenta(p.getByRole('button', { name: a })); await pausa(p, 600); } await clicar(p, V(p.getByRole('button', { name: /Nova Parceria/ })), 700); });
  await fala(6, async () => {
    await digita(V(m().locator('input:not([type]), input[type=text]')), 'Parceria Soja Gleba Sul 2026/2027', 300, 40);
    await tenta(m().locator('select').filter({ hasText: 'Meia (50/50)' }));
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '01092026', 300, 70);
    await digita(m().getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '31082027', 300, 70);
    await tenta(m().locator('select').filter({ hasText: /Centralizado/ }));
  });
  await fala(7, async () => {
    await clicar(p, V(m().getByText(/^Participantes/)), 600);
    await clicar(p, V(m().getByRole('button', { name: '+ Participante' })), 400); await clicar(p, V(m().getByRole('button', { name: '+ Participante' })), 400);
    const N = m().getByPlaceholder('João Silva'), C = m().getByPlaceholder('000.000.000-00'), P = m().getByPlaceholder('50.00');
    await digita(N.nth(0), 'Agropecuária Boa Esperança', 200, 30); await digita(C.nth(0), '98765432000198', 200, 30); await digita(P.nth(0), '70', 200, 80);
    await sel(m().locator('select').filter({ hasText: 'Entra com a terra' }).nth(0), 'Entra com máquinas', 300); await sel(m().locator('select').filter({ hasText: 'Sim (emitente' }).nth(0), 'Sim (emitente da NF-e)', 300);
    await digita(N.nth(1), 'José Antônio Ribeiro', 200, 30); await digita(C.nth(1), '11144477735', 200, 30); await digita(P.nth(1), '30', 200, 80);
    await sel(m().locator('select').filter({ hasText: 'Entra com a terra' }).nth(1), 'Entra com a terra', 300);
    await tenta(m().getByText(/distribuição visual/i)); await shot('participantes');
  });
  await fala(8, async () => { await clicar(p, V(m().getByText(/^Distribuição de Custos/)), 700); await tenta(m().getByRole('button', { name: /Regra de Exceção/ })); await pausa(p, 1500);
    const sv = V(m().getByRole('button', { name: 'Salvar Parceria' }));
    if (process.env.PARC_SALVA === '1') { await clicar(p, sv, 500); await conf(); } else { await moverPara(p, sv); await pausa(p, 1500); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  // Salvar Parceria dá 404 (tabela parcerias inexistente, Banco de Dúvidas 89): fala 9 só com PARC_SALVA=1.
  if (process.env.PARC_SALVA === '1') await fala(9, async () => { await pausa(p, 800); await tenta(p.getByText(/Parceria Soja Gleba Sul/).first()); await shot('lista'); });
  await fala(10, async () => { await obr('IBS / CBS — 2027'); });
  await fala(11, async () => { await pausa(p, 600); await tenta(p.getByText(/PIS \+ COFINS/).first()); await pausa(p, 1200); await tenta(p.getByText(/ICMS \(estadual\)/).first()); await pausa(p, 1200); await tenta(p.getByText(/Alíquotas de referência/).first()); });
  await fala(12, async () => { await clicar(p, V(p.getByRole('button', { name: 'Calculadora' })), 800);
    await digita(V(p.getByPlaceholder('Ex: 5.000.000')), '5000000', 300, 70); await digita(V(p.getByPlaceholder('Ex: 2.000.000')), '2000000', 300, 70); await p.keyboard.press('Tab');
    await pausa(p, 800); await tenta(p.getByText(/Resultado da simulação/)); await shot('calc'); });
  await fala(13, async () => { await clicar(p, V(p.getByRole('button', { name: 'Agro — Reduções' })), 900); await tenta(p.getByText('Soja em grão')); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: 'Cronograma' })), 900); await tenta(p.getByText(/ICMS e ISS extintos/)); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula49-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
