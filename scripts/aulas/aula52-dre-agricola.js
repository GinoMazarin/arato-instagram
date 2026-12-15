// Aula 52: DRE agrícola (só leitura). Resultados → Resultado Econômico → DRE Agrícola: Todas as fazendas, Safra 2026/2027, receita pelos
// títulos reais do CR, 3 ciclos → Gerar relatório; ciclos em colunas; R$ por hectare. Depois, DRE por Empresa (todas as empresas, Out–Dez/2026 → Atualizar), acrescentada em 15/12/2026 (itens 91, 97 e 110 corrigidos).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.11,1.83,2.93,1.93,14.08,4.13,9.77,7.24,7.65,7.71,8.62,14.18').split(',').map(Number);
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
  const RES = () => p.getByText('Resultados', { exact: true }).filter({ visible: true }).last(); const DOC = () => p.getByText(/^Documentos\s*Fiscais$/).filter({ visible: true }).last(); const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula52-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;








  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, RES()); });
  await fala(2, async () => { await clicar(p, RES(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Resultado Econômico')); await clicar(p, dlg('Resultado Econômico'), 300); });
  await fala(4, async () => { await clicar(p, dlg('DRE Agrícola'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 800); const ss = p.locator('select').filter({ visible: true });
    await sel(ss.nth(0), 'Todas as fazendas', 700); await sel(ss.nth(1), 'Safra 2026/2027', 1200); await tenta(ss.nth(2)); await pausa(p, 1500); });
  await fala(6, async () => { await tenta(p.getByText(/Ciclos \(/)); await pausa(p, 800); await tenta(p.getByText(/Soja 26\/27 Boa Esperança/).first()); await pausa(p, 600); await clicar(p, V(p.getByRole('button', { name: 'Gerar relatório' })), 1500); });
  await fala(7, async () => { await pausa(p, 600); await tenta(p.getByText('Receita', { exact: true }).first()); await pausa(p, 1200); await tenta(p.getByText('Resultado', { exact: true }).first()); await pausa(p, 1200); await tenta(p.getByText('Margem bruta após os custos de produção').first()); await pausa(p, 1200); await tenta(p.getByText('Resultado gerencial').first()); await shot('dre'); });
  await fala(8, async () => { await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 500); const vs = V(p.locator('select').filter({ hasText: 'R$ por hectare' })); if (await vs.count()) await sel(vs, 'R$ por hectare', 1500); else await clicar(p, V(p.getByRole('button', { name: 'R$ por hectare' })), 1500); await tenta(p.getByText('Área plantada (ha)').first()); await shot('ha'); });
  await fala(9, async () => { await tenta(p.getByText('Sem ciclo / rateio pendente').first()); await pausa(p, 1800); await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 500); await tenta(p.getByRole('button', { name: /Imprimir/ })); await pausa(p, 800); await tenta(p.getByRole('button', { name: /^Excel/ })); await shot('final'); });
  await pausa(p, 1500);
  await fala(10, async () => { await moverPara(p, RES()); await clicar(p, RES(), 300); await clicar(p, dlg('Resultado Econômico'), 300); await clicar(p, dlg('DRE por Empresa'), 300); });
  await fala(11, async () => { await pausa(p, 1500); await tenta(V(p.locator('select').filter({ hasText: 'Todas as empresas' }))); await pausa(p, 1500); await tenta(p.getByText(/DE \(COMPETÊNCIA\)/i).first()); await pausa(p, 1200); const a = V(p.getByRole('button', { name: 'Atualizar' })); if (await a.count()) await clicar(p, a, 500); });
  await fala(12, async () => { await pausa(p, 1000); const t = V(p.getByText('Transportes Boa Esperança').last()); await centro(t).catch(() => {}); await tenta(t); await pausa(p, 1500); await tenta(p.getByText('Salários brutos e complemento').last()); await pausa(p, 1500); await tenta(p.getByText('INSS Patronal').last()); await pausa(p, 1200); await tenta(p.getByText('FGTS', { exact: true }).last()); await pausa(p, 1500); await tenta(p.getByText(/RESULTADO GERENCIAL/).last()); await shot('empresa'); });
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula52-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
