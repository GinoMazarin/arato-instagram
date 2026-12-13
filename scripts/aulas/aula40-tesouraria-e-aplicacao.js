// Aula 40: tesouraria e aplicação financeira. Financeiro → Tesouraria → Lançamento de Tesouraria → + Novo Lançamento:
// Transferência entre Contas, Sicredi Conta Movimento (fictícia, Aula 09) → Conta Caixa, R$ 2.000,00, hoje → Salvar.
// Operações de Tesouraria (lista). Cadastros → Cadastros — Financeiro → Contas Bancárias → + Nova Conta: "Sicredi Investimento Exemplo",
// titular Agropecuária Boa Esperança, banco Sicredi, Conta Investimento → Salvar (lista das contas existentes borrada na montagem).
// Financeiro → Tesouraria → Aplicações Financeiras → + Nova Aplicação: "CDB Sicredi 100% CDI", CDB, Sicredi, Sicredi Conta Movimento →
// Sicredi Investimento Exemplo, R$ 20.000,00, 100% CDI, 12/12/2026 a 13/12/2027 → Salvar. SALVAR=0 faz ensaio. Gravar com LANG=pt_BR.UTF-8.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '9.48,1.57,1.78,2.32,7.52,4.83,6.97,9.20,1.46,2.72,8.39,8.49,2.01,8.41,4.21,7.03,1.88,6.32,5.49,10.50,1.46,3.45').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
  const t0 = Date.now(); const marcas = []; const avisos = []; const eventos = {};
  const marca = n => { eventos[n] = (Date.now() - t0) / 1000; };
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
  const DOCK = t => V(p.getByText(t, { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const combo = async (gatilho, busca, opcao) => { const g = V(m().getByText(gatilho, { exact: true })); await centro(g); await clicar(p, g, 400); await pausa(p, 400); if (busca) { await p.keyboard.type(busca, { delay: 70 }); await pausa(p, 600); } const o = p.getByRole('option', { name: opcao }).filter({ visible: true }); if (await o.count()) await clicar(p, o.first(), 400); else await clicar(p, p.getByText(opcao).filter({ visible: true }).last(), 400); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };
  const salvar = async (rot = 'Salvar') => { const s = V(m().getByRole('button', { name: rot, exact: true })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await conf(); await pausa(p, 1200); } else { await moverPara(p, s); await pausa(p, 400); await V(m().getByRole('button', { name: 'Cancelar', exact: true })).click(); await pausa(p, 800); } };
  const tes = async item => { await clicar(p, DOCK('Financeiro'), 300); await pausa(p, 450); await clicar(p, dlg('Tesouraria'), 300); await pausa(p, 450); await clicar(p, dlg(item), 300); await pausa(p, 1200); await fecha(); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, DOCK('Financeiro')); });
  await fala(2, async () => { await clicar(p, DOCK('Financeiro'), 400); });
  await fala(3, async () => { await clicar(p, dlg('Tesouraria'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Lançamento de Tesouraria'), 400); });
  await fala(5, async () => { await pausa(p, 1200); await fecha(); await tenta(p.getByText('Lançamento de Mútuo', { exact: true }).first()); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Novo Lançamento/ })), 800); });
  await fala(6, async () => { await pausa(p, 600); await sel(V(m().locator('select').first()), { label: 'Transferência entre Contas' }, 900); });
  await fala(7, async () => { await sel(V(m().locator('select').nth(1)), { label: 'Sicredi Conta Movimento' }, 900); await sel(V(m().locator('select').nth(2)), { label: 'Conta Caixa' }, 900); });
  await fala(8, async () => { await digita(V(m().getByPlaceholder('0,00')), '200000', 500, 130); await tenta(m().getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 900); await tenta(m().getByText(/Dois lançamentos serão criados/)); });
  await fala(9, async () => { await salvar(); });
  await fala(10, async () => { await pausa(p, 800); await tenta(p.getByText(/2\.000,00/).filter({ visible: true }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula40-tes.png` });
  await fala(11, async () => { await tes('Operações de Tesouraria'); await tenta(p.getByText('Transferência entre Contas', { exact: true }).first()); await pausa(p, 1000); await tenta(p.getByText('Aplicação Financeira', { exact: true }).first()); await pausa(p, 800); await tenta(p.getByRole('button', { name: /Nova Operação/ })); });
  await fala(12, async () => { await clicar(p, DOCK('Cadastros'), 300); await pausa(p, 450); await clicar(p, dlg('Cadastros — Financeiro'), 300); await pausa(p, 450); await clicar(p, dlg('Contas Bancárias'), 300); marca('contas_ini'); await pausa(p, 1200); await fecha(); await tenta(p.getByText('Conta Caixa', { exact: true }).first()); });
  await fala(13, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Conta/ })), 500); marca('contas_modal'); });
  await fala(14, async () => { await pausa(p, 700); await digita(V(m().getByPlaceholder(/Bradesco PJ Rural/)), 'Sicredi Investimento Exemplo', 400, 50); await combo('— Selecione o titular —', 'Agropec', 'Agropecuária Boa Esperança'); await pausa(p, 400); await combo('— Selecione o banco —', 'Sicredi', 'Sicredi'); });
  await fala(15, async () => { await sel(S('Conta Investimento'), { label: 'Conta Investimento' }, 1000); await p.screenshot({ path: `${SAIDA}/aula40-conta.png` }); await salvar(); marca('contas_fim'); });
  await fala(16, async () => { await tes('Aplicações Financeiras'); marca('aplic'); });
  await fala(17, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Aplicação/ })), 500); });
  await fala(18, async () => { await pausa(p, 600); await digita(V(m().getByPlaceholder('Ex.: CDB Bradesco 105% CDI')), 'CDB Sicredi 100% CDI', 400, 60); await sel(S('LCA'), { label: 'CDB' }, 500); await digita(V(m().getByPlaceholder('Ex.: Bradesco, XP, Nubank')), 'Sicredi', 400, 80); });
  await fala(19, async () => { const sc = m().locator('select').filter({ hasText: '— não informado —' });
    const o1 = await V(sc.nth(0)).evaluate(e => [...e.options].find(x => /Sicredi Conta Movimento/.test(x.text))?.value).catch(() => null); if (o1) await sel(V(sc.nth(0)), o1, 800); else avisos.push('sem conta corrente');
    const o2 = await V(m().locator('select').filter({ hasText: '— não informado —' }).last()).evaluate(e => [...e.options].find(x => /Investimento/.test(x.text))?.value).catch(() => null); if (o2) await sel(V(m().locator('select').filter({ hasText: '— não informado —' }).last()), o2, 800); else avisos.push('sem conta investimento'); });
  await fala(20, async () => { await digita(V(m().getByPlaceholder('0,00')), '2000000', 400, 120); await digita(V(m().getByPlaceholder(/105,00 para CDB/)), '10000', 400, 120); await sel(S('Prefixado'), { label: 'CDI' }, 500); await digita(V(m().getByPlaceholder('dd/mm/aaaa').nth(1)), '13122027', 400, 110); });
  await p.screenshot({ path: `${SAIDA}/aula40-aplic.png` });
  await fala(21, async () => { await salvar(); });
  await fala(22, async () => { await pausa(p, 1000); await tenta(p.getByText(/CDB Sicredi/).filter({ visible: true }).first()); await pausa(p, 1500); await tenta(p.getByText(/20\.000,00/).filter({ visible: true }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula40-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula40-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, eventos, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, eventos, avisos }));
})();
