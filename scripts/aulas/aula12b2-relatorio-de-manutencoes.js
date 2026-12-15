// Aula 12b, parte B: relatório de manutenções. Produção → Máquinas → Manutenções → Gerar Relatório (Trator 01: troca de óleo,
// corretiva, R$ 850,00; revisão de 500 h, preventiva, R$ 1.400,00); depois a aba Custos por Máquina (manutenção + combustível).
// Só leitura.
// Locução audio12b2 (f2 da Aula 15).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '2.93,1.70,1.78,1.70,9.87,13.53,12.17').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  await ctx.route(/sefaz|antt|transmit|emitir|autoriz|ciot/i, r => r.request().method() === 'GET' ? r.continue() : r.abort());
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const dock = t => V(t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const digita = async (loc, txt, antes = 400, delay = 110) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const selOp = async (texto, label, d = 900) => { const s = V(m().locator('select').filter({ has: p.locator('option', { hasText: texto }) })); await centro(s); await escolher(p, s, { label }, d); };
  const conf = async () => { await pausa(p, 600); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); for (let k = 0; k < 8 && !(await c.count()); k++) await pausa(p, 400); if (await c.count()) await clicar(p, c, 900); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const menu = async (grupo, item) => { await clicar(p, dock('Produção'), 400); await pausa(p, 700); await clicar(p, V(p.locator('dialog[open]').getByText(grupo, { exact: true })), 500); await pausa(p, 500); await clicar(p, V(p.locator('dialog[open]').getByText(item, { exact: true })), 500); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await pausa(p, 1200); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 400); });
  await fala(3, async () => { await clicar(p, V(p.locator('dialog[open]').getByText('Máquinas', { exact: true })), 400); });
  await fala(4, async () => { await clicar(p, V(p.locator('dialog[open]').getByText('Manutenções', { exact: true })), 400); });
  await fala(5, async () => {
    await pausa(p, 1200);
    for (const t of ['Data Início', 'Por Período da Safra / Ciclo', 'Trator', 'Corretiva', 'Trator 01']) { await tenta(p.getByText(t, { exact: true })); await pausa(p, 700); }
    await clicar(p, V(p.getByRole('button', { name: /Gerar Relatório/ })), 700);
  });
  await fala(6, async () => {
    await pausa(p, 1500);
    for (const t of [/Trator · Fazenda Boa Esperança/, /2 manutenç/, 'TROCA DE OLEO E FILTROS', /^Corretiva$/, 'REVISAO DE 500 HORAS', /^Preventiva$/]) { await tenta(typeof t === 'string' ? p.locator('table').getByText(t, { exact: true }) : p.locator('table').getByText(t)); await pausa(p, 1100); }
  });
  await p.screenshot({ path: `${SAIDA}/aula12b2-rel.png` });
  await fala(7, async () => {
    await clicar(p, V(p.getByText('Custos por Máquina', { exact: true })), 500); await pausa(p, 1200);
    await clicar(p, V(p.getByRole('button', { name: /Gerar Relatório/ })), 600); await pausa(p, 1500);
    for (const t of ['Manutenção', 'Combustível', 'Total']) { await tenta(p.locator('table').getByText(t, { exact: true }).first()); await pausa(p, 900); }
    await tenta(p.getByRole('button', { name: /PDF/ })); await pausa(p, 500); await tenta(p.getByRole('button', { name: /Exportar Excel/ }));
  });
  await p.screenshot({ path: `${SAIDA}/aula12b2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula12b2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
