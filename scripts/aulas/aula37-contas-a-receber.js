// Aula 37: contas a receber. Financeiro → Contas a Pagar / Receber → Contas a Receber → + Novo Lançamento:
// Agropecuária Boa Esperança; cliente José Antônio Ribeiro (fictício); Recibo 0001; operação 1.02.01.01.003 Prestação de serviço;
// "Serviço de plantio — 100 ha na Gleba Sul"; R$ 15.000,00 à vista, vencimento hoje; PIX, BANCO DO BRASIL; Safra 2026/2027;
// Soja 26/27 Boa Esperança; CC 1 — Agricultura → Salvar → título → Baixar → (Baixar sem NF) → Confirmar Baixa.
// PARTE=A grava só as falas 1–10 (o recebimento é a parte B, aula37b-recebimento.js). Locução audio37 (falas 2–3 e 12 da Aula 36).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '4.88,1.57,3.00,2.04,8.83,7.84,6.84,6.66,6.16,4.08,5.54,3.40,4.62,6.24,5.17').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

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
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar (ação|baixa)/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Contas a Receber'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText('Arrendamentos', { exact: false }).first()); await pausa(p, 800); await tenta(p.getByText('Barter', { exact: true }).first()); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Novo Lançamento/ })), 800); });
  await fala(6, async () => { await pausa(p, 800); await sel(V(m().locator('select').filter({ hasText: 'Agropecuária Boa Esperança' })), { label: 'Agropecuária Boa Esperança' }, 700);
    const f = S('Selecionar do cadastro'); const o = await f.evaluate(e => [...e.options].find(x => x.text.startsWith('José Antônio Ribeiro'))?.value); await sel(f, o, 1000); });
  await fala(7, async () => { await digita(V(m().getByPlaceholder('Ex: 001234')), '0001', 400, 150); await sel(S('Duplicata'), { label: 'Recibo' }, 800);
    await clicar(p, V(m().getByText('— Selecionar operação —')), 400); await p.keyboard.type('serv', { delay: 70 }); await pausa(p, 600);
    await clicar(p, p.getByText(/1\.02\.01\.01\.003 — PRESTAÇÃO DE SERVIÇO/).filter({ visible: true }).last(), 500); });
  await fala(8, async () => { await digita(V(m().getByPlaceholder('Ex: Venda de soja — Talhão 3')), 'Serviço de plantio — 100 ha na Gleba Sul', 400, 30); await digita(V(m().getByPlaceholder('0,00')), '1500000', 500, 120); await tenta(m().getByPlaceholder('dd/mm/aaaa').first()); });
  await fala(9, async () => { await sel(S('Débito Automático'), { label: 'PIX' }, 500); await sel(S('Conta Caixa'), { label: 'BANCO DO BRASIL' }, 500); await sel(S('Safra 2031/2032'), { label: 'Safra 2026/2027' }, 1500);
    const c = S('Soja 26/27 Boa'); const o = await c.evaluate(e => [...e.options].find(x => /Soja 26\/27 Boa Esperança/.test(x.text))?.value); await sel(c, o, 600); await sel(S('Agricultura'), { label: '1 — Agricultura' }, 600); });
  await p.screenshot({ path: `${SAIDA}/aula37-form.png`, fullPage: true });
  await fala(10, async () => { await tenta(m().getByText('À Vista', { exact: true })); await pausa(p, 1200); await clicar(p, V(m().getByRole('button', { name: /Salvar Lançamento/ })), 500); await conf(); await pausa(p, 1000); });
  if (process.env.PARTE !== 'A') {
  const tit = () => V(p.getByText(/Serviço de plantio/).first());
  await fala(11, async () => { await pausa(p, 800); await tenta(tit()); await pausa(p, 1500); await clicar(p, tit(), 600); });
  await fala(12, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Baixar/ })), 600); });
  await fala(13, async () => { await pausa(p, 1000); const sn = V(p.getByRole('button', { name: 'Baixar sem NF' })); if (await sn.count()) { await tenta(p.getByPlaceholder(/Buscar por nº NF/)); await pausa(p, 1200); await clicar(p, sn, 600); } else avisos.push('sem tela de vincular NF'); });
  await fala(14, async () => { await pausa(p, 800); const B = V(p.locator('[role=dialog], dialog[open], [data-arato-overlay="true"]').filter({ hasText: 'Baixar Lançamento' }));
    const I = i => B.locator('input,select').filter({ visible: true }).nth(i);
    await tenta(I(3)); await pausa(p, 700); await tenta(I(4)); await pausa(p, 500); await escolher(p, I(6), { label: 'PIX' }, 400); await escolher(p, I(7), { label: 'BANCO DO BRASIL' }, 400);
    await clicar(p, V(p.getByRole('button', { name: 'Confirmar Baixa' })), 400); await conf(); });
  await fala(15, async () => { await fecha(); await pausa(p, 800); await tenta(tit()); await pausa(p, 1500); await tenta(p.getByText(/Recebido:/).first()); });
  }
  await p.screenshot({ path: `${SAIDA}/aula37-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula37-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
