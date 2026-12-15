// Aula 40b, parte B: compras no cartão pelo Contas a Pagar (layout novo). Antes da parte útil, abre Contas a Pagar e filtra
// pelo produtor Agropecuária Boa Esperança (a lista sem filtro tem salários reais). Dois lançamentos da Agro Insumos Exemplo
// Ltda, operação 2.01.01.03.001 Manutenção de Máq./Equip./Implem., forma Cartão de Crédito, Cartão Exemplo •••• 4321,
// Safra 2026/2027, Soja 26/27 Boa Esperança, CC 2: "Peças de reposição — trator" R$ 1.200,00 e "Filtros de óleo e
// combustível" R$ 450,00. SALVAR=0 cancela. Locução audio40c2.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '9.56,11.52,8.80,4.83,8.78').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
  const t0 = Date.now(); const marcas = []; const avisos = []; const eventos = {};
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const marca = n => { eventos[n] = (Date.now() - t0) / 1000; };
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
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  // fora da gravação útil: abre Contas a Pagar e filtra pelo produtor (a lista sem filtro tem salários reais)
  await FIN().click(); await pausa(p, 700); await dlg('Contas a Pagar / Receber').click(); await pausa(p, 600); await dlg('Contas a Pagar').click(); await pausa(p, 2500); await fecha();
  await V(p.locator('div:has(> label:text-is("Produtor")) [data-arato-filter-select] button')).click(); await pausa(p, 500);
  await V(p.locator('label').filter({ hasText: /^Agropecuária Boa Esperança$/ })).click(); await pausa(p, 300);
  await p.mouse.click(400, 160); await pausa(p, 300);
  await V(p.getByRole('button', { name: /Atualizar/ })).click(); await pausa(p, 2500);
  const inicioUtil = (Date.now() - t0) / 1000;

  const rapida = async (desc, valor) => {
    await clicar(p, V(p.getByRole('button', { name: /Novo Lançamento/ })), 300); await pausa(p, 600);
    await S('Antônio Exemplo Pereira').selectOption({ label: 'Agropecuária Boa Esperança' });
    const f = S('Selecionar do cadastro'); await f.selectOption(await f.evaluate(e => [...e.options].find(x => x.text.startsWith('Agro Insumos Exemplo'))?.value));
    await V(m().getByText('— Selecionar operação —')).click(); await p.keyboard.type('MANUT', { delay: 20 }); await pausa(p, 400);
    await p.getByText(/2\.01\.01\.03\.001 — MANUTENÇÃO DE MAQ/).filter({ visible: true }).last().click();
    await V(m().getByPlaceholder('Ex: Compra de herbicida — Talhão 3')).fill(desc);
    const vl = V(m().getByPlaceholder('0,00')); await vl.click(); await vl.pressSequentially(valor, { delay: 20 });
    await S('Débito Automático').selectOption({ label: 'Cartão de Crédito' }); await pausa(p, 300);
    await S('Cartão Exemplo').selectOption({ label: 'Cartão Exemplo — Banco Exemplo •••• 4321' });
    await S('Safra 2031/2032').selectOption({ label: 'Safra 2026/2027' });
    const c = S('Soja 26/27 Boa'); await c.selectOption(await c.evaluate(e => [...e.options].find(x => /Soja 26\/27 Boa Esperança/.test(x.text))?.value));
    await S('Manutenção de Máquinas e Implementos').selectOption({ label: '2 — Manutenção de Máquinas e Implementos' });
    const sv = V(m().getByRole('button', { name: /Salvar Lançamento|Criar \d+ parcelas/ }));
    if (SALVAR) { await clicar(p, sv, 300); await conf(); await pausa(p, 1000); } else { await moverPara(p, sv); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 200); }
  };
  const compra = async (desc, valor, rapido) => {
    const d = rapido ? 20 : 400, t = rapido ? 25 : 60;
    await clicar(p, V(p.getByRole('button', { name: /Novo Lançamento/ })), rapido ? 300 : 600); await pausa(p, rapido ? 500 : 800);
    await sel(S('Antônio Exemplo Pereira'), { label: 'Agropecuária Boa Esperança' }, d);
    const f = S('Selecionar do cadastro'); const o = await f.evaluate(e => [...e.options].find(x => x.text.startsWith('Agro Insumos Exemplo'))?.value); await sel(f, o, d);
    await clicar(p, V(m().getByText('— Selecionar operação —')), d); await p.keyboard.type('MANUT', { delay: t }); await pausa(p, 500);
    await clicar(p, p.getByText(/2\.01\.01\.03\.001 — MANUTENÇÃO DE MAQ/).filter({ visible: true }).last(), rapido ? 200 : 500);
    await digita(V(m().getByPlaceholder('Ex: Compra de herbicida — Talhão 3')), desc, d, rapido ? 15 : 40);
    await digita(V(m().getByPlaceholder('0,00')), valor, d, rapido ? 40 : 130);
  };
  const pagamento = async rapido => {
    const d = rapido ? 150 : 700;
    await sel(S('Débito Automático'), { label: 'Cartão de Crédito' }, d); await pausa(p, rapido ? 300 : 800);
    await sel(S('Cartão Exemplo'), { label: 'Cartão Exemplo — Banco Exemplo •••• 4321' }, d);
    if (!rapido) { await pausa(p, 600); await tenta(m().getByText(/vai pra fatura do cartão/)); }
  };
  const fim = async rapido => {
    const d = rapido ? 150 : 600;
    await sel(S('Safra 2031/2032'), { label: 'Safra 2026/2027' }, d);
    const c = S('Soja 26/27 Boa'); const o = await c.evaluate(e => [...e.options].find(x => /Soja 26\/27 Boa Esperança/.test(x.text))?.value); await sel(c, o, d);
    await sel(S('Manutenção de Máquinas e Implementos'), { label: '2 — Manutenção de Máquinas e Implementos' }, d);
    const sv = V(m().getByRole('button', { name: /Salvar Lançamento|Criar \d+ parcelas/ }));
    if (SALVAR) { await clicar(p, sv, 400); await conf(); await pausa(p, 1200); } else { await moverPara(p, sv); await pausa(p, 500); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 300); }
  };
  await fala(1, async () => { await pausa(p, 1500); await tenta(p.locator('tbody tr').first()); await pausa(p, 2500); await moverPara(p, V(p.getByRole('button', { name: /Novo Lançamento/ }))); await pausa(p, 2000); });
  await fala(2, async () => { await compra('Peças de reposição — trator', '120000', false); });
  await fala(3, async () => { await pagamento(false); });
  await p.screenshot({ path: `${SAIDA}/aula40b2-form.png` });
  await fala(4, async () => { await fim(false); });
  await fala(5, async () => { await rapida('Filtros de óleo e combustível', '45000'); await pausa(p, 800); await tenta(p.locator('tbody tr').filter({ hasText: /Filtros de óleo/ }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula40b2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula40b2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
