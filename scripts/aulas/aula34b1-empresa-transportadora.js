// Aula 34b, parte A: empresa transportadora do grupo. Cadastros → Cadastros — Entidades → Empresas → + Nova Empresa:
// Transportes Boa Esperança Ltda (fictícia), finalidade Transportadora, CNPJ 33.444.555/0001-81, IE 13123456799 (MT),
// CRT 3 Regime Normal, Lucro Presumido; endereço Rodovia BR-163, km 590, Zona Rural, Nova Mutum/MT 78450-000 (IBGE 5106224);
// RNTRC 12345678. SALVAR=0 não salva. Locução audio34b1/f1..f10 (f2, f3 da Aula 39a).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.53,1.88,2.64,1.49,8.12,6.77,9.40,9.20,7.11,9.48').split(',').map(Number);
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

  const aba = t => V(m().getByRole('button', { name: t, exact: true }));
  const ph = t => V(m().getByPlaceholder(t, { exact: true }));
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 4000); await moverPara(p, CAD()); });
  await fala(2, async () => { await clicar(p, CAD(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Cadastros — Entidades'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Empresas'), 400); });
  await fala(5, async () => { await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: '+ Nova Empresa' })), 500); await pausa(p, 1200); await digita(ph('Ex: Costa Beber Agropecuária Ltda'), 'Transportes Boa Esperança Ltda', 250, 35); await digita(ph('Ex: Fazenda Santa Fé'), 'Transportes Boa Esperança', 250, 35); });
  await fala(6, async () => { await clicar(p, V(m().getByText('Transportadora', { exact: true })), 600); await pausa(p, 1000); await tenta(m().getByText(/aparece nos seletores de CT-e/)); });
  await fala(7, async () => { await digita(ph('00.000.000/0001-00'), '33444555000181', 300, 80); await digita(ph('Apenas dígitos'), '13123456799', 400, 80); await sel(V(m().locator('select').filter({ hasText: 'Regime Normal' })), { label: '3 — Regime Normal' }, 600); await sel(V(m().locator('select').filter({ hasText: 'Lucro Presumido' })), { label: 'Lucro Presumido' }, 600); });
  await fala(8, async () => {
    await clicar(p, aba('Endereço'), 500); await pausa(p, 500);
    await digita(ph('00000-000'), '78450000', 200, 60); await pausa(p, 300);
    const E = i => m().locator('input').filter({ visible: true }).nth(i);
    await digita(E(1), 'Rodovia BR-163, km 590', 120, 22); await digita(E(2), 'S/N', 120, 40); await digita(E(4), 'Zona Rural', 120, 28); await digita(E(5), 'Nova Mutum', 120, 28); await digita(E(6), '5106224', 120, 35);
    await sel(V(m().locator('select').filter({ hasText: 'MT' })), { label: 'MT' }, 400);
  });
  await fala(9, async () => { await clicar(p, aba('Registros'), 500); await pausa(p, 600); await digita(ph('00000000'), '12345678', 600, 100); });
  await p.screenshot({ path: `${SAIDA}/aula34b1-form.png` });
  await fala(10, async () => { if (SALVAR) { await clicar(p, V(m().getByRole('button', { name: 'Salvar empresa' })), 500); await conf(); await pausa(p, 1500); await tenta(p.getByText('Transportes Boa Esperança Ltda').first()); } else { await clicar(p, aba('Dados Gerais'), 500); } });
  await p.screenshot({ path: `${SAIDA}/aula34b1-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34b1-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
