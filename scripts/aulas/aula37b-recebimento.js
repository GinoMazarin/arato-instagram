// Aula 37, parte B: recebimento do título lançado na parte A (aba Em aberto) (falas 11, 12, nova 13 e 14; a baixa a receber não pede NF nem forma). Antes de inicioUtil (cortado) abre Contas a Receber.
// Aula 37: contas a receber. Financeiro → Contas a Pagar / Receber → Contas a Receber → + Novo Lançamento:
// Agropecuária Boa Esperança; cliente José Antônio Ribeiro (fictício); Recibo 0001; operação 1.02.01.01.003 Prestação de serviço;
// "Serviço de plantio — 100 ha na Gleba Sul"; R$ 15.000,00 à vista, vencimento hoje; PIX, BANCO DO BRASIL; Safra 2026/2027;
// Soja 26/27 Boa Esperança; CC 1 — Agricultura → Salvar → título → Baixar → (Baixar sem NF) → Confirmar Baixa.
// Locução audio37 (falas 2–3 e 12 da Aula 36).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.54,3.40,5.96,5.17').split(',').map(Number);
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

  await p.goto('https://web.arato.agr.br/financeiro/receber', { waitUntil: 'networkidle' }); await pausa(p, 3000); await p.mouse.move(900, 700); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;
  const tit = () => V(p.getByText(/Serviço de plantio — 100 ha/));
  await fala(1, async () => { await pausa(p, 600); await tenta(V(p.getByText(/Serviço de plantio — 100 ha/))); await pausa(p, 1500); await clicar(p, tit(), 600); });
  await fala(2, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Baixar/ })), 600); });
  await fala(3, async () => { await pausa(p, 800); const B = V(p.locator('[role=dialog], dialog[open], [data-arato-overlay="true"]').filter({ hasText: 'Baixar Lançamento' }));
    await tenta(B.locator('input').filter({ visible: true }).nth(3)); await pausa(p, 600); await tenta(B.getByPlaceholder('dd/mm/aaaa')); await pausa(p, 400);
    await escolher(p, V(B.locator('select')), { label: 'BANCO DO BRASIL' }, 500);
    await clicar(p, V(p.getByRole('button', { name: 'Confirmar Baixa' })), 400); await conf(); });
  await fala(4, async () => { await fecha(); await pausa(p, 800); await clicar(p, V(p.getByText('Baixados', { exact: true })), 500); await pausa(p, 1200); await tenta(V(p.getByText(/Serviço de plantio — 100 ha/))); await pausa(p, 800); await tenta(p.getByText(/Recebido:/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula37b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula37b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
