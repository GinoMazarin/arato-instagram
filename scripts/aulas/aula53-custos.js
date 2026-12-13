// Aula 53: custos (só leitura). Resultados → Custos → Custos Totais (todas as fazendas, Safra 2026/2027 → Gerar); Custo / ha (Safra
// 2026/2027, 3 ciclos → Gerar → R$ por hectare); Regras de Rateio → + Nova Regra (Por Área Plantada, Fazenda Boa Esperança, 2026/2027,
// "Rateio Administrativo 26/27") → Cancelar: a lista de Centros de Custo da regra vem vazia (Banco de Dúvidas 93).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.58,1.83,1.80,1.75,11.62,7.44,6.37,5.04,8.67,6.71,5.98,13.01,7.13').split(',').map(Number);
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
  const shot = n => p.screenshot({ path: `${SAIDA}/aula53-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;









  const cus = async item => { await p.evaluate(() => window.scrollTo({ top: 0 })); await p.mouse.move(700, 300); await clicar(p, RES(), 300); await pausa(p, 500); await clicar(p, dlg('Custos'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, RES()); });
  await fala(2, async () => { await clicar(p, RES(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Custos')); await clicar(p, dlg('Custos'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Custos Totais'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 600); const ss = p.locator('select').filter({ visible: true }); await sel(ss.nth(0), 'Todas as fazendas', 600); await sel(ss.nth(1), 'Safra 2026/2027', 900);
    await tenta(V(p.getByPlaceholder('dd/mm/aaaa'))); await pausa(p, 900); await clicar(p, V(p.getByRole('button', { name: 'Gerar relatório' })), 1500); });
  await fala(6, async () => { await pausa(p, 500); await tenta(p.getByText('Desembolso operacional').first()); await pausa(p, 1200); await tenta(p.getByText('Sem ciclo', { exact: true }).first()); await pausa(p, 1200); await tenta(p.getByText('Em que foi gasto').first()); await pausa(p, 900); await tenta(p.getByText('Serviços agrícolas').first()); await shot('totais'); });
  await fala(7, async () => { await cus('Custo / ha'); });
  await fala(8, async () => { await pausa(p, 600); const ss = p.locator('select').filter({ visible: true }); await sel(ss.nth(0), 'Todas as fazendas', 600); await sel(ss.nth(1), 'Safra 2026/2027', 1200);
    await tenta(p.getByText(/Ciclos \(/)); await pausa(p, 500); await clicar(p, V(p.getByRole('button', { name: 'Gerar relatório' })), 1500); });
  await fala(9, async () => { await pausa(p, 500); await tenta(p.getByText(/Custos realizados/).first()); await pausa(p, 1200); await tenta(p.getByText('Fertilizantes').first()); await pausa(p, 800);
    const vs = V(p.locator('select').filter({ hasText: 'R$ por hectare' })); if (await vs.count()) await sel(vs, 'R$ por hectare', 1200); await tenta(p.getByText(/TOTAL DE CUSTOS E DESPESAS/).first()); await shot('ha'); });
  await fala(10, async () => { await cus('Regras de Rateio'); });
  await fala(11, async () => { await pausa(p, 600); await tenta(p.getByText(/Nível 2 — Fazenda → Ciclos:/).first()); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Nova Regra/ })), 800); });
  await fala(12, async () => { const r = p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
    await tenta(r.getByText('Atribuído', { exact: true })); await pausa(p, 900); await clicar(p, V(r.getByText('Por Área Plantada', { exact: true })), 700);
    await sel(V(r.locator('select').nth(0)), 'Fazenda Boa Esperança', 600); await sel(V(r.locator('select').nth(1)), 'Safra 2026/2027', 900);
    await digita(V(r.getByPlaceholder('Ex: Regra Soja 25/26')), 'Rateio Administrativo 26/27', 300, 40); await tenta(r.getByText(/Soja · 2400 ha/)); await pausa(p, 800); await shot('regra');
    await clicar(p, V(r.getByText('7 · Administrativo', { exact: true })), 600);
    const cr = V(r.getByRole('button', { name: /Criar Regra/ })); if (process.env.RATEIO_SALVA === '1') { await clicar(p, cr, 600); await conf(); } else { await moverPara(p, cr); await pausa(p, 1000); await clicar(p, V(r.getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  if (process.env.RATEIO_SALVA === '1') await fala(13, async () => { await pausa(p, 800); await tenta(p.getByText('Rateio Administrativo 26/27').first()); await pausa(p, 1500); await tenta(p.getByText(/Por Área|Área Plantada/).last()); await shot('regra-lista'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula53-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
