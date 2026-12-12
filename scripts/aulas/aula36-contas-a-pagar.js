// Aula 36: contas a pagar. Financeiro → Contas a Pagar / Receber → Contas a Pagar → filtro Produtor = Agropecuária Boa Esperança
// (a lista sem filtro mostra salários reais da conta: é borrada na montagem até o filtro valer) → + Novo Lançamento:
// Armazém Geral Exemplo Ltda, Boleto 5501, operação 2.01.01.04.007 Taxa de secagem e armazenagem, R$ 4.800,00, 1º venc. hoje,
// Boleto, Conta Caixa, Safra 2026/2027, Soja 26/27 Boa Esperança, CC 1 — Agricultura, Parcelado 2x mensal → Salvar →
// parcela 1 → Baixar (R$ 2.400,00, hoje, Boleto, Conta Caixa) → Confirmar Baixa. SALVAR=0 faz ensaio (para na fala 12).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.50,1.57,3.00,1.75,9.53,6.64,6.11,8.65,8.67,8.59,11.57,1.96,4.62,3.40,10.92,2.01,6.53').split(',').map(Number);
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
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Contas a Pagar'), 400); marca('lista_sem_filtro'); });
  await fala(5, async () => {
    await pausa(p, 800); await fecha();
    await tenta(p.locator('div:has(> label:text-is("Status")) [data-arato-filter-select] button')); await pausa(p, 700);
    await tenta(p.getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 700);
    await clicar(p, V(p.locator('div:has(> label:text-is("Produtor")) [data-arato-filter-select] button')), 400); await pausa(p, 500);
    await clicar(p, V(p.locator('label').filter({ hasText: /^Agropecuária Boa Esperança$/ })), 400); await pausa(p, 300);
    await p.mouse.click(400, 160); await pausa(p, 300);
    await clicar(p, V(p.getByRole('button', { name: /Atualizar/ })), 300); await pausa(p, 1200); marca('filtrado');
  });
  await fala(6, async () => { await tenta(p.locator('tbody tr').filter({ hasText: 'Agro Insumos Exemplo' }).first()); await pausa(p, 1500); await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: /Novo Lançamento/ })), 600); });
  await fala(7, async () => { await pausa(p, 800); await sel(S('TESTE'), { label: 'Agropecuária Boa Esperança' }, 700);
    const f = S('Selecionar do cadastro'); const o = await f.evaluate(e => [...e.options].find(x => x.text.startsWith('Armazém Geral Exemplo'))?.value); await sel(f, o, 1000); });
  await fala(8, async () => { await digita(V(m().getByPlaceholder('Ex: 001234')), '5501', 400, 150); await sel(S('Duplicata'), { label: 'Boleto' }, 800);
    await clicar(p, V(m().getByText('— Selecionar operação —')), 400); await p.keyboard.type('secagem', { delay: 70 }); await pausa(p, 600);
    await clicar(p, p.getByText(/TAXA DE SECAGEM E ARMAZENAGEM/).filter({ visible: true }).last(), 500); });
  await fala(9, async () => { await digita(V(m().getByPlaceholder('Ex: Compra de herbicida — Talhão 3')), 'Armazenagem de soja — dezembro e janeiro', 400, 35); await digita(V(m().getByPlaceholder('0,00')), '480000', 500, 130); await tenta(m().getByPlaceholder('dd/mm/aaaa').first()); });
  await fala(10, async () => { await sel(S('Débito Automático'), { label: 'Boleto' }, 500); await sel(S('Conta Caixa'), { label: 'Conta Caixa' }, 500); await sel(S('Safra 2031/2032'), { label: 'Safra 2026/2027' }, 1500);
    const c = S('Soja 26/27 Boa'); const o = await c.evaluate(e => [...e.options].find(x => /Soja 26\/27 Boa Esperança/.test(x.text))?.value); await sel(c, o, 800); await sel(S('Agricultura'), { label: '1 — Agricultura' }, 600); avisos.push('ciclo=' + await c.evaluate(e => e.options[e.selectedIndex].text) + ' cc=' + await S('Agricultura').evaluate(e => e.options[e.selectedIndex].text)); });
  await fala(11, async () => { await clicar(p, V(m().getByText('Parcelado', { exact: true })), 500); await pausa(p, 600);
    const n = V(m().getByPlaceholder('0', { exact: true })); await centro(n); await moverPara(p, n); await pausa(p, 800);
    await tenta(S('Bimestral')); await pausa(p, 800); await clicar(p, V(m().getByRole('button', { name: 'Gerar', exact: true })), 500); await pausa(p, 1000); await tenta(m().getByText('Vencimento', { exact: true }).last()); await p.mouse.wheel(0, 300); await pausa(p, 800); });
  await p.screenshot({ path: `${SAIDA}/aula36-form.png`, fullPage: true });
  if (!SALVAR) { await moverPara(p, V(m().getByRole('button', { name: /Criar \d+ parcelas|Salvar Lançamento/ }))); await pausa(p, 1000); }
  else {
  await fala(12, async () => { await clicar(p, V(m().getByRole('button', { name: /Criar \d+ parcelas|Salvar Lançamento/ })), 400); await conf(); await pausa(p, 1500); marca('salvo'); });
  const parc = () => V(p.locator('tr').filter({ hasText: 'Armazém Geral Exemplo' }).filter({ hasText: /1\/2/ }));
  await fala(13, async () => { await tenta(p.locator('tr').filter({ hasText: 'Armazém Geral Exemplo' }).filter({ hasText: /2\/2/ }).first()); await pausa(p, 1500); await clicar(p, parc().locator('td').nth(4), 800); });
  await fala(14, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Baixar/ })), 600); });
  await fala(15, async () => { await pausa(p, 1000); const B = V(p.locator('[role=dialog], dialog[open], [data-arato-overlay="true"]').filter({ hasText: 'Baixar Lançamento' }));
    const I = i => B.locator('input,select').filter({ visible: true }).nth(i);
    await tenta(I(3)); await pausa(p, 1000); await tenta(I(4)); await pausa(p, 700);
    await sel(I(6), { label: 'Boleto' }, 500); await sel(I(7), { label: 'Conta Caixa' }, 500);
    await tenta(I(0)); await pausa(p, 600); await tenta(B.getByText(/Anexar arquivo/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula36-baixa.png` });
  await fala(16, async () => { await clicar(p, V(p.getByRole('button', { name: 'Confirmar Baixa' })), 500); await conf(); await pausa(p, 1500); marca('baixado'); });
  await fala(17, async () => { await fecha(); await pausa(p, 800); await tenta(parc()); await pausa(p, 1500); await tenta(p.locator('tr').filter({ hasText: 'Armazém Geral Exemplo' }).filter({ hasText: /2\/2/ }).first()); });
  }
  await p.screenshot({ path: `${SAIDA}/aula36-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula36-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, eventos, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, eventos, avisos }));
})();
