// Aula 39, parte A: cadastro de funcionário. Cadastros → Cadastros — Entidades → Funcionários → + Novo:
// "Maria Exemplo Souza" (fictícia), CLT, função Operador, área Operacional, admissão 01/12/2026, produtor Agropecuária Boa Esperança,
// centro de custo Agricultura; aba Remuneração: salário base R$ 3.800,00 (líquido calculado sozinho) → Salvar Funcionário.
// Gravar com LANG=pt_BR.UTF-8. SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.73,1.88,2.64,2.09,5.69,9.77,8.41,4.81,6.90,1.83,10.68,6.90,2.14,6.53').split(',').map(Number);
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
  const CAD = () => V(p.getByText('Cadastros', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const digita = async (loc, txt, antes = 350, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const combo = async (gatilho, busca, opcao) => { await centro(V(m().getByText(gatilho, { exact: true }))); await clicar(p, V(m().getByText(gatilho, { exact: true })), 400); await pausa(p, 400); if (busca) { await p.keyboard.type(busca, { delay: 70 }); await pausa(p, 500); } const o = p.getByRole('option', { name: opcao, exact: true }).filter({ visible: true }); if (await o.count()) await clicar(p, o.first(), 400); else await clicar(p, p.getByText(opcao, { exact: true }).filter({ visible: true }).last(), 400); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar ação/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CAD()); });
  await fala(2, async () => { await clicar(p, CAD(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Cadastros — Entidades'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Funcionários'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText('Funções', { exact: true }).first()); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /^\+ Novo$/ })), 700); });
  await fala(6, async () => { await pausa(p, 800); await digita(I(0), 'Maria Exemplo Souza', 400, 60); await pausa(p, 600); await tenta(I(1)); await pausa(p, 600); await tenta(I(5)); });
  await fala(7, async () => { await sel(V(m().locator('select').filter({ hasText: 'Diarista / Volante' })), { label: 'CLT' }, 800); await tenta(V(m().locator('select').filter({ hasText: 'automático pelo vínculo' }))); await pausa(p, 700);
    await clicar(p, V(m().getByText('— sem função —', { exact: true })), 400); await pausa(p, 500); await clicar(p, V(p.getByRole('option', { name: 'Operador', exact: true })), 400); await pausa(p, 500); await sel(V(m().locator('select').filter({ hasText: 'Operacional (Campo / Fazenda)' })), { label: 'Operacional (Campo / Fazenda)' }, 600); });
  await fala(8, async () => { const d = V(m().getByPlaceholder('dd/mm/aaaa').nth(1)); await digita(d, '01122026', 400, 120); await pausa(p, 600); await tenta(m().getByPlaceholder('Banco')); });
  await fala(9, async () => { await combo('— Sem vínculo —', 'Agropec', 'Agropecuária Boa Esperança'); await pausa(p, 600); await p.keyboard.press('Escape'); await pausa(p, 400);
    const cc = m().getByText('— Sem vínculo —', { exact: true }); if (await V(cc).count()) await combo('— Sem vínculo —', 'Agric', '1 — Agricultura'); else avisos.push('sem combo CC'); });
  await p.screenshot({ path: `${SAIDA}/aula39a-dados.png`, fullPage: true });
  await fala(10, async () => { await clicar(p, V(m().getByText('Remuneração', { exact: true })), 500); });
  await fala(11, async () => { await pausa(p, 600); await digita(I(0), '380000', 500, 130); await pausa(p, 1200); await tenta(I(1)); await pausa(p, 1000); await tenta(m().getByText('Encargos trabalhistas', { exact: false }).first()); });
  await fala(12, async () => { await tenta(m().getByText(/Benefícios mensais/).first()); await pausa(p, 1200); await tenta(m().getByText(/Empregador rural/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula39a-rem.png`, fullPage: true });
  await fala(13, async () => { const s = V(m().getByRole('button', { name: 'Salvar Funcionário' })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await conf(); await pausa(p, 1200); } else { await moverPara(p, s); await pausa(p, 500); await V(m().getByRole('button', { name: 'Cancelar', exact: true })).click(); await pausa(p, 800); } });
  await fala(14, async () => { await pausa(p, 800); await tenta(V(p.getByText('Maria Exemplo Souza'))); await pausa(p, 1500); await tenta(V(p.getByText(/3\.800,00/))); });
  await p.screenshot({ path: `${SAIDA}/aula39a-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39a-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
