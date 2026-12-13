// Aula 39f: rescisão. Financeiro → Contas a Pagar / Receber → Folha de Pagamento → aba Rescisões → Maria Exemplo Souza
// (fictícia) → dispensa sem justa causa em 13/12/2026, aviso prévio indenizado, pagar até 23/12/2026 → Lançar rescisão.
// Locução audio39f/f1..f11 (f2..f4 da Aula 39b).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '3.68,1.57,3.00,2.06,6.43,10.00,13.56,9.06,10.08,11.23,5.75').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const ok = async () => { await pausa(p, 900); const c = p.getByRole('button', { name: /^(Confirmar|Lançar no Contas a Pagar|Lançar rescisão|Lançar|Sim|OK)$/ }).filter({ visible: true }); if (await c.count()) { await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1800); } };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await p.mouse.move(800, 420); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;

  const ABA = () => V(p.locator('button').filter({ hasText: 'Rescis' }));
  const verba = t => V(p.locator('tr').filter({ hasText: t }));
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 1500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Folha de Pagamento'), 400); });
  await fala(5, async () => { await pausa(p, 500); await fecha(); await clicar(p, ABA(), 600); await escolher(p, V(p.locator('select').filter({ hasText: 'Escolha o funcionário' })), { label: 'Maria Exemplo Souza — Agropecuária Boa Esperança' }, 1200); });
  await fala(6, async () => { await pausa(p, 800); await escolher(p, V(p.locator('select').filter({ hasText: 'Pedido de demissão' })), { label: 'Dispensa sem justa causa' }, 1000); await tenta(p.locator('input[value="13/12/2026"]')); await pausa(p, 1500); await escolher(p, V(p.locator('select').filter({ hasText: 'Indenizado' })), { label: 'Indenizado' }, 1500); });
  await fala(7, async () => { await tenta(verba('Saldo de salário').locator('input')); await pausa(p, 1500); await tenta(verba('Aviso prévio').locator('input')); await pausa(p, 1500); await tenta(verba('Férias proporcionais').locator('input')); await pausa(p, 1500); await tenta(verba('INSS sobre').locator('input')); await pausa(p, 1800); await tenta(p.getByText('+ Adicionar verba').first()); await pausa(p, 1200); await tenta(verba('Outros descontos').locator('input')); });
  await fala(8, async () => { await tenta(p.getByText(/^Líquido a pagar/).first()); await pausa(p, 1800); await tenta(p.getByText(/^FGTS do mês/).first()); await pausa(p, 1500); await tenta(p.getByText(/^Multa do FGTS/).first()); await pausa(p, 1200); await tenta(p.getByText(/^Saldo do FGTS/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula39f-calculo.png` });
  await fala(9, async () => { await tenta(p.locator('input[value="23/12/2026"]')); await pausa(p, 2500); await tenta(p.getByText(/^Observação$/).first()); await pausa(p, 2000); await tenta(p.getByRole('button', { name: /Prévia do comprovante/ })); });
  await fala(10, async () => { await clicar(p, V(p.getByRole('button', { name: /Lançar rescisão/ })), 800); await ok(); });
  await fala(11, async () => { await pausa(p, 1000); const v = V(p.getByRole('button', { name: /Voltar à lista/ })); if (await v.count()) await clicar(p, v, 400); await tenta(V(p.locator('tr').filter({ hasText: 'Maria Exemplo Souza' })).locator('td').nth(3)); });
  await p.screenshot({ path: `${SAIDA}/aula39f-rescisao-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39f-rescisao-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
