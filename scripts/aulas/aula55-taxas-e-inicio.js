// Aula 55: taxas de referência e painel inicial (só leitura). Configurações → Sistema → Taxas de Referência (não clica em Atualizar
// nem em Lançar Manual); dock Início: saudação, mercados, busca, Alertas & Pendências, Quadro de Avisos, Mercado.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.49,2.14,2.30,1.99,10.27,7.03,6.50,3.66,9.74,9.20,10.79').split(',').map(Number);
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
  const INI = () => p.getByText('Início', { exact: true }).filter({ visible: true }).last(); const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula55-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;







  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CFG()); });
  await fala(2, async () => { await clicar(p, CFG(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Sistema')); await clicar(p, dlg('Sistema'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Taxas de Referência'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 600); for (const t of ['CDI', 'IPCA', 'SELIC']) { await tenta(p.getByText(t, { exact: true }).first()); await pausa(p, 700); } await tenta(p.getByText(/Todos os valores em % a\.a\./)); await pausa(p, 800); await tenta(p.getByText(/Cron: dia 1º/)); });
  await fala(6, async () => { await tenta(p.getByRole('button', { name: /Atualizar Agora/ })); await pausa(p, 1800); await tenta(p.getByRole('button', { name: /Lançar Manual/ })); });
  await fala(7, async () => { await tenta(p.getByText('Como usar nos Contratos Financeiros')); await pausa(p, 1200); await tenta(p.getByText(/TEF \(Taxa Efetiva\)/)); await shot('taxas'); });
  await fala(8, async () => { await p.mouse.move(700, 300); await clicar(p, INI(), 1200); });
  await fala(9, async () => { await pausa(p, 600); await tenta(p.getByText(/ciclos ativos/).first()); await pausa(p, 1500); await tenta(p.getByText('CBOT aberto').first()); await pausa(p, 1500); await tenta(p.getByPlaceholder(/Buscar lançamentos/).first()); });
  await fala(10, async () => { await tenta(p.getByText(/Alertas & Pendências/).first()); await pausa(p, 1200); await tenta(p.getByText(/conta a pagar VENCIDA/i).first()); await pausa(p, 1200); await tenta(p.getByText(/estoque negativo/).first()); await pausa(p, 1200); await tenta(p.getByText(/ver →/).first()); await shot('inicio'); });
  await fala(11, async () => { await tenta(p.getByText(/Quadro de Avisos/).first()); await pausa(p, 1500); await tenta(p.getByText(/ITR 2026/).first()); await pausa(p, 1500); await tenta(p.getByText(/SOJA CBOT/).first()); await pausa(p, 1200); await tenta(p.getByText('PTAX', { exact: true }).first()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula55-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
