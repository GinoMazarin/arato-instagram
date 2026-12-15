// Aula 40b, parte D: pagar a fatura. Abre Cartões de Crédito → Faturas → detalhe antes da parte útil; Pagar fatura →
// Conta Caixa, hoje → Confirmar Pagamento; aba Conciliação (só apontada). SALVAR=0 cancela. Locução audio40c4.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '3.45,10.14,3.74,7.11').split(',').map(Number);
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

  await p.goto('https://web.arato.agr.br/financeiro/cartoes', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await V(p.getByText(/^Faturas$/)).click(); await pausa(p, 1200); await V(p.getByText(/detalhe/)).click(); await pausa(p, 1500);
  const inicioUtil = (Date.now() - t0) / 1000;
  await fala(1, async () => { await pausa(p, 300); await tenta(p.getByText('Fechada', { exact: true }).first()); await pausa(p, 600); await clicar(p, V(p.getByRole('button', { name: /Pagar fatura/ })), 500); });
  await fala(2, async () => {
    await pausa(p, 600);
    await escolher(p, V(m().locator('select').filter({ has: p.locator('option', { hasText: 'Conta Caixa' }) })), { label: 'Conta Caixa' }, 1000);
    await tenta(m().getByPlaceholder('dd/mm/aaaa')); await pausa(p, 1200); await tenta(m().getByText(/Gera um lançamento único/));
  });
  await p.screenshot({ path: `${SAIDA}/aula40b4-pagar.png` });
  await fala(3, async () => {
    const cp = V(m().getByRole('button', { name: 'Confirmar Pagamento' }));
    if (SALVAR) { await clicar(p, cp, 500); await conf(); await pausa(p, 1500); await tenta(p.getByText(/^Paga$/).first()); } else { await moverPara(p, cp); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 300); }
  });
  await p.screenshot({ path: `${SAIDA}/aula40b4-paga.png` });
  await fala(4, async () => { await clicar(p, V(p.getByText('Conciliação', { exact: true })), 400); await pausa(p, 1000); await tenta(p.getByText('— Selecionar cartão —')); await pausa(p, 900); await tenta(p.getByText('— Selecionar fatura —')); });
  await p.screenshot({ path: `${SAIDA}/aula40b4-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula40b4-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
