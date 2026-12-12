// Aula 38: adiantamentos a fornecedores e previsão de gastos. Financeiro → Contas a Pagar / Receber →
// Adiantamentos a Fornecedores → + Novo Adiantamento: Agro Insumos Exemplo Ltda, "Adiantamento de fertilizantes — safra 26/27",
// PED-2026-010, entrega prevista 15/01/2027, R$ 20.000,00, BANCO DO BRASIL, Safra 2026/2027, pagamento já realizado → Salvar.
// Depois Previsão de Gastos → + Nova Previsão: OG 2.01.01.02.001 Compra de combustíveis, Fazenda Boa Esperança, Agropecuária Boa Esperança,
// Safra 2026/2027, Soja 26/27 Boa Esperança, CC Agricultura, "Diesel para a colheita", R$ 30.000,00, venc. 15/01/2027 → Lançar.
// SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.25,1.57,3.00,3.19,9.53,4.75,6.11,6.27,7.73,2.46,4.94,6.09,1.93,6.84,4.55,8.67,8.75,3.00,4.28').split(',').map(Number);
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
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const M = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = (root, t) => V(root.locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar (ação|baixa)/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };
  const menu = async item => { await clicar(p, FIN(), 300); await pausa(p, 500); await clicar(p, dlg('Contas a Pagar / Receber'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Adiantamentos a Fornecedores'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText(/^Aberto\(/).first()); await pausa(p, 800); await tenta(p.getByText(/^Aplicados\(/).first()); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Novo Adiantamento/ })), 800); });
  const A = () => M();
  await fala(6, async () => { await pausa(p, 800); const f = S(A(), 'Agro Insumos Exemplo'); const o = await f.evaluate(e => [...e.options].find(x => x.text.startsWith('Agro Insumos Exemplo Ltda — 112'))?.value); await sel(f, o, 800); });
  await fala(7, async () => { await digita(V(A().getByPlaceholder(/Adiantamento Insumos Safra/)), 'Adiantamento de fertilizantes — safra 26/27', 300, 35); await digita(V(A().getByPlaceholder('Ex: PED-2025-001')), 'PED-2026-010', 300, 80); await tenta(A().getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 600); await digita(V(A().getByPlaceholder('dd/mm/aaaa').nth(1)), '15012027', 300, 110); });
  await fala(8, async () => { await digita(V(A().getByPlaceholder('0,00')), '2000000', 400, 120); await sel(S(A(), 'Conta Caixa'), { label: 'BANCO DO BRASIL — BB' }, 600); await sel(S(A(), 'Safra 2031/2032'), { label: 'Safra 2026/2027' }, 600); });
  await fala(9, async () => { const ck = V(A().locator('label, div').filter({ hasText: /^Pagamento já realizado/ }).locator('input[type=checkbox]')); await centro(ck); if (!(await ck.isChecked())) await clicar(p, ck, 600); else await moverPara(p, ck); await pausa(p, 800); });
  await p.screenshot({ path: `${SAIDA}/aula38-adiant.png` });
  await fala(10, async () => { const s = V(A().getByRole('button', { name: 'Salvar Adiantamento' })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await conf(); await pausa(p, 1500); } else { await moverPara(p, s); await pausa(p, 600); await V(A().getByRole('button', { name: 'Cancelar', exact: true })).click(); await pausa(p, 800); } });
  await fala(11, async () => { await pausa(p, 800); await tenta(p.getByText(/Adiantamento de fertilizantes/).filter({ visible: true }).first()); await pausa(p, 1500); await tenta(p.getByText(/20\.000,00/).filter({ visible: true }).first()); });
  // previsão
  await fala(12, async () => { await menu('Previsão de Gastos'); });
  await fala(13, async () => { await pausa(p, 1200); await fecha(); await clicar(p, V(p.getByRole('button', { name: /Nova Previsão/ })), 600); });
  const P = () => V(p.locator('div').filter({ has: p.getByText('Nova Previsão de Gasto', { exact: true }) }).filter({ has: p.getByRole('button', { name: 'Lançar previsão' }) }).last());
  await fala(14, async () => { await pausa(p, 800); await clicar(p, V(p.getByText('Selecione a OG (pode ser um grupo)')), 400); await p.keyboard.type('combust', { delay: 80 }); await pausa(p, 900);
    await clicar(p, V(p.getByText('2.01.01.02.001 · COMPRA DE COMBUSTÍVEIS', { exact: true })), 500);
    await sel(V(p.locator('select').filter({ hasText: 'Fazenda Boa Esperança' })), { label: 'Fazenda Boa Esperança' }, 800); });
  await fala(15, async () => { await sel(V(p.locator('select').filter({ hasText: '— Sem produtor —' })), { label: 'Agropecuária Boa Esperança' }, 600); await sel(V(p.locator('select').filter({ hasText: 'Pela data de vencimento' })), { label: 'Safra 2026/2027' }, 1000);
    const c = V(p.locator('select').filter({ hasText: '— Nenhum —' }).first()); const o = await c.evaluate(e => [...e.options].find(x => /Soja 26\/27 Boa/.test(x.text))?.value).catch(() => null); if (o) await sel(c, o, 600); else avisos.push('ciclo sem Soja 26/27');
    await sel(V(p.locator('select').filter({ hasText: 'Lavoura Boa Esperança' })), { label: 'Agricultura' }, 600); });
  await fala(16, async () => { await digita(V(p.getByPlaceholder('Ex.: Manutenção preventiva da frota')), 'Diesel para a colheita', 300, 50); await digita(V(p.locator('input[placeholder="0,00"]').last()), '30000', 400, 140);
    const d = V(p.locator('input[type=date]').last()); await centro(d); await moverPara(p, d); await d.fill('2027-01-15'); await pausa(p, 800); await tenta(p.getByText('Repetir (recorrência)')); });
  await p.screenshot({ path: `${SAIDA}/aula38-prev.png` });
  await fala(17, async () => { const s = V(p.getByRole('button', { name: 'Lançar previsão' })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await conf(); await pausa(p, 1500); } else { await moverPara(p, s); await pausa(p, 500); await V(p.getByRole('button', { name: 'Cancelar', exact: true })).last().click(); await pausa(p, 800); } });
  await fala(18, async () => { await clicar(p, V(p.getByText('Previsto × Realizado', { exact: true })), 600); });
  await fala(19, async () => { await pausa(p, 1500); await tenta(p.getByText(/Diesel|DIESEL/).filter({ visible: true }).first()); await pausa(p, 1500); await tenta(p.getByText(/30\.000,00/).filter({ visible: true }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula38-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula38-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
