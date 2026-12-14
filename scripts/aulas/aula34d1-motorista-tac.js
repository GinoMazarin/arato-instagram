// Aula 34d, parte A: motorista autônomo (TAC). Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos →
// Motoristas → + Novo Motorista: Carlos Autônomo Exemplo (fictício), CPF 222.333.444-05, CNH 98765432100 cat. E MT, validade
// 30/06/2031, transportadora "— autônomo (TAC — CIOT obrigatório) —". SALVAR=0 não salva. Locução audio34d1 (f2-f5 da Aula 34).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.32,2.85,2.53,2.59,4.81,8.49,8.62').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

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
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const salvar = async () => { const s = V(m().getByRole('button', { name: 'Salvar', exact: true })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else { await moverPara(p, s); await pausa(p, 500); await V(m().getByRole('button', { name: 'Cancelar', exact: true })).click(); await pausa(p, 800); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 3500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Fretes e Transporte'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Transportadoras / Veículos'), 400); });
  await fala(5, async () => { await pausa(p, 600); await fecha(); await clicar(p, V(p.getByText(/^Motoristas \(/)), 500); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Novo Motorista' })), 500); });
  await fala(6, async () => { await pausa(p, 400); await digita(I(0), 'Carlos Autônomo Exemplo', 300, 40); await digita(I(1), '22233344405', 300, 50); await digita(I(2), '98765432100', 300, 40); await sel(I(3), { label: 'E' }, 300); await sel(I(4), { label: 'MT' }, 300); await digita(I(5), '30062031', 300, 60); });
  await fala(7, async () => { const t = V(m().locator('select').filter({ hasText: 'autônomo (TAC' })); await sel(t, { index: 0 }, 1500); await tenta(t); await pausa(p, 1500); await salvar(); });
  await p.screenshot({ path: `${SAIDA}/aula34d1-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34d1-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
