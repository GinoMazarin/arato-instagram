// Aula 29b: aditivos e novo contrato pelo saldo (layout novo, dock). Comercial & Logística → Comercialização → Contratos de Grãos →
// CTR-2026/006 (Trading Exemplo S.A., 10.000 sc, 500 entregues) → Abrir → Aditivos: prazo de entrega 30/04/2027 → 31/05/2027
// (aditivo de 13/12/2026) e preço R$ 118,00 → R$ 120,00. Depois Novo contrato pelo saldo: 9.500 sc a R$ 125,00, CFOP 5101.
// Histórico: aditivos 1-6 (ensaio com preço errado, corrigido) borrados no DOM.
// Locução audio29b/f1..f16 (f2..f4 da Aula 29).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [6.64,2.85,2.09,2.98,8.80,8.49,6.64,9.82,5.56,8.59,5.83,5.04,8.62,9.74,5.88,5.54];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  // Os aditivos 1-6 do histórico são de um ensaio anterior (preço digitado errado e corrigido): ficam borrados.
  await ctx.addInitScript(() => { setInterval(() => document.querySelectorAll('tr').forEach(tr => { const td = tr.querySelector('td'); if (td && /^[1-6]$/.test(td.innerText.trim()) && /Gino M Migotto/.test(tr.innerText)) tr.style.filter = 'blur(6px)'; }), 150); });
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  const trig = () => V(m().getByText('— selecione —', { exact: true }));
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const row = () => V(p.locator('tr').filter({ hasText: 'CTR-2026/006' }));
  const sec = () => m().locator('xpath=.//*[normalize-space(text())="Novo aditivo"]/..');
  const obs = () => sec().locator('xpath=.//*[normalize-space(text())="Observação"]/following::input[1]');
  const reg = async () => { await clicar(p, V(sec().getByRole('button', { name: 'Registrar aditivo' })), 500); await conf(); const c = V(p.getByRole('button', { name: /^(Confirmar|Sim|Registrar)$/ })); if (await c.count()) { await c.click(); await pausa(p, 1200); } };

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 4500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 500); });
  await fala(3, async () => { await clicar(p, dlg('Comercialização'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Contratos de Grãos'), 400); });
  await fala(5, async () => { await pausa(p, 1800); await tenta(row().getByText('Trading Exemplo S.A.').first()); await pausa(p, 1200); await tenta(row().getByText(/500 sc/).first()); await pausa(p, 1500); await clicar(p, V(row().getByRole('button', { name: 'Abrir' })), 800); });
  await fala(6, async () => { await pausa(p, 1200); await tenta(m().getByText(/só mudam pela aba Aditivos/).first()); await pausa(p, 3500); await clicar(p, V(m().getByRole('button', { name: 'Aditivos', exact: true })), 800); });
  await fala(7, async () => { await escolher(p, V(sec().locator('select')), { label: 'Prazo de entrega' }, 800); await digita(V(sec().getByPlaceholder('dd/mm/aaaa')), '13122026', 1200, 140); });
  await fala(8, async () => { await digita(sec().getByPlaceholder('dd/mm/aaaa').nth(1), '31052027', 1500, 140); await digita(obs(), 'Comprador pediu entrega em maio', 1200, 60); });
  await p.screenshot({ path: `${SAIDA}/aula29b-prazo.png` });
  await fala(9, async () => { await reg(); await pausa(p, 1200); await tenta(m().getByText('Histórico').first()); });
  await fala(10, async () => { await escolher(p, V(sec().locator('select')), { label: 'Preço' }, 1000); await digita(V(sec().getByPlaceholder('dd/mm/aaaa')), '13122026', 600, 100); await digita(V(sec().getByPlaceholder('0,0000')), '120,00', 1200, 180); });
  await fala(11, async () => { await reg(); await pausa(p, 1200); await tenta(m().getByText(/Valor com aditivos/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula29b-aditivos.png` });
  await fala(12, async () => { await tenta(m().getByText(/Mudou volume e preço juntos/).first()); await pausa(p, 1500); await clicar(p, V(m().getByRole('button', { name: 'Novo contrato pelo saldo' })), 800); });
  await fala(13, async () => { await pausa(p, 1200); await tenta(m().getByText(/Contrato novo pelo saldo/).first()); await pausa(p, 2500); await tenta(m().getByPlaceholder('0 sc')); });
  await fala(14, async () => { await escolher(p, sel('selecione a natureza'), { label: 'Venda de Produção — Intraestadual / Produtor Rural PF (CFOP 5101)' }, 1000); await digita(V(m().getByPlaceholder('0,0000')), '125,00', 1500, 180); await m().getByText('Itens do Contrato').first().click({ force: true }); await pausa(p, 1000); await tenta(m().getByText(/Valor Total: R\$/).last()); });
  await p.screenshot({ path: `${SAIDA}/aula29b-saldo.png` });
  await fala(15, async () => { await clicar(p, V(m().getByRole('button', { name: 'Salvar Contrato' })), 500); await conf(); });
  await fala(16, async () => { await pausa(p, 1500); const f = V(p.getByRole('button', { name: /Fechar/ })); if (await f.count()) { await f.click(); await pausa(p, 1000); } await tenta(row().getByText('CTR-2026/006').first()); await pausa(p, 1500); await tenta(V(p.locator('tr').filter({ hasText: '9.500 sc' }).filter({ hasText: 'Trading' })).getByText('Trading Exemplo S.A.').first()); });
  await p.screenshot({ path: `${SAIDA}/aula29b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula29b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
