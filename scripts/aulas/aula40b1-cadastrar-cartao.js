// Aula 40b, parte A: cadastrar o cartão de crédito (layout novo, dock). Financeiro → Cartões de Crédito → + Novo Cartão:
// "Cartão Exemplo — Banco Exemplo", Banco Exemplo, Mastercard, final 4321, limite R$ 20.000,00, fechamento dia 5,
// vencimento dia 15 (fictícios). SALVAR=0 cancela. Locução audio40c1 (f2 da Aula 36).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.61,1.57,1.78,11.10,11.91,6.56').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  await ctx.addInitScript(() => { window.open = function () { return window; }; window.print = function () {}; });
  const ROTA = 1;
  await ctx.route(/sefaz|antt|transmit|emitir|autoriz|ciot/i, r => { if (r.request().method() === 'GET') return r.continue(); avisos.push('BLOQUEADO ' + r.request().url()); return r.abort(); });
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

  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const FIN = () => dock('Financeiro');
  const apos = t => V(m().getByText(t)).locator('xpath=following::input[1]');
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 3800); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Cartões de Crédito'), 400); });
  await fala(4, async () => {
    await pausa(p, 1200); await tenta(p.getByText('Nenhum cartão cadastrado')); await pausa(p, 800);
    await clicar(p, V(p.getByRole('button', { name: /Novo Cartão/ })), 600); await pausa(p, 700);
    await digita(V(m().getByPlaceholder('Ex: Empresa Rancho Alegre — Bradesco')), 'Cartão Exemplo — Banco Exemplo', 400, 50);
    await digita(V(m().getByPlaceholder('Ex: Bradesco, Itaú, BB')), 'Banco Exemplo', 400, 60);
    await escolher(p, V(m().locator('select').filter({ has: p.locator('option', { hasText: 'Mastercard' }) })), { label: 'Mastercard' }, 800);
  });
  await fala(5, async () => {
    await digita(V(m().getByPlaceholder('1234')), '4321', 400, 150);
    const lim = V(m().getByPlaceholder('0,00')); await digita(lim, '20000,00', 600, 120);
    avisos.push('limite=' + await lim.inputValue());
    await digita(apos(/^Dia de fechamento/), '5', 900, 150);
    await digita(apos(/^Dia de vencimento/), '15', 900, 150);
  });
  await p.screenshot({ path: `${SAIDA}/aula40b1-form.png` });
  await fala(6, async () => {
    const cad = V(m().getByRole('button', { name: /Cadastrar cartão/ }));
    if (SALVAR) { await clicar(p, cad, 600); await conf(); await pausa(p, 1500); await tenta(p.getByText(/Cartão Exemplo/).first()); }
    else { await moverPara(p, cad); await pausa(p, 600); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 400); }
  });
  await p.screenshot({ path: `${SAIDA}/aula40b1-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula40b1-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
