// Aula 44: relatórios financeiros (só leitura). Financeiro → Relatórios Financeiros → Fluxo de Caixa Previsto (abre 10/01/2027, Mensal, Realizado);
// Gastos por Classificação (fim 31/01/2027, reais e previsões, analítico → Gerar); Movimentos de Tesouraria (de 01/12/2026 → Atualizar);
// CP / CR — Contas → Abrir filtro e gerar (mostra o filtro, sem gerar). Nada é gravado.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '10.03,1.57,2.80,2.46,8.54,7.34,3.66,5.22,7.24,10.00,5.36,5.98,8.07,8.41,8.15').split(',').map(Number);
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
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Nova Apólice|Novo Consórcio/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula44-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;



  const rel = async item => { await p.mouse.move(700, 300); await clicar(p, FIN(), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios Financeiros'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 800); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Relatórios Financeiros')); await clicar(p, dlg('Relatórios Financeiros'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Fluxo de Caixa Previsto'), 300); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.getByText('Saldo Inicial', { exact: true })); await pausa(p, 1500); await tenta(p.getByText('Saldo Acumulado', { exact: true }).first()); await pausa(p, 1500); await tenta(p.locator('tr').filter({ hasText: '20/01/2027' }).first()); });
  await fala(6, async () => { const r = V(p.locator('tr').filter({ hasText: '10/01/2027' })); await centro(r); await clicar(p, r.locator('td').first(), 1200); await tenta(p.getByText(/Consórcio Exemplo — Cota 0123 — Parcela 1\/100/).first()); await pausa(p, 800); await tenta(p.getByText(/NF 1234 — Agro Insumos/).first()); await shot('aberto'); });
  await fala(7, async () => { await centro(V(p.getByText('Mensal', { exact: true }))); await clicar(p, V(p.getByText('Mensal', { exact: true })), 1000); await tenta(p.getByText('Total Entradas').first()); await pausa(p, 600); await shot('mensal'); });
  await fala(8, async () => { await clicar(p, V(p.getByText('Diário', { exact: true })), 700); await clicar(p, V(p.getByText('Realizado', { exact: true })), 1200); await tenta(p.locator('tr').filter({ hasText: /12\/2026|dez/ }).first()); await shot('realizado'); });
  await fala(9, async () => { await rel('Gastos por Classificação'); });
  await fala(10, async () => {
    await pausa(p, 600); await tenta(V(p.getByPlaceholder('dd/mm/aaaa')));
    await digita(p.getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '31012027', 300, 80);
    await sel(V(p.locator('select').filter({ hasText: 'Reais e previsões' })), 'Reais e previsões', 500);
    await tenta(p.getByText(/Analítico — gastos por OG/)); await pausa(p, 600);
    await clicar(p, V(p.getByRole('button', { name: /Gerar Relatório/ })), 800);
  });
  await fala(11, async () => { await pausa(p, 800); const og = p.getByText(/TAXA DE SECAGEM/).first(); await tenta(og); await pausa(p, 1500); await tenta(p.getByText(/TOTAL GERAL/).last()); await shot('classificacao'); });
  await fala(12, async () => { await rel('Movimentos de Tesouraria'); });
  await fala(13, async () => {
    await digita(V(p.getByPlaceholder('dd/mm/aaaa')), '01122026', 300, 80);
    await clicar(p, V(p.getByRole('button', { name: 'Atualizar', exact: true })), 1000);
    await tenta(p.getByText('Resumo por conta', { exact: true })); await pausa(p, 800); await tenta(p.getByText('TARIFA PACOTE DE SERVICOS').last()); await shot('tesouraria');
  });
  await fala(14, async () => { await rel('CP / CR — Contas'); await pausa(p, 600); await clicar(p, V(p.getByText(/Abrir filtro e gerar/)), 800); });
  await fala(15, async () => {
    const f = p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ hasText: 'Relatório CP / CR' }).last();
    await tenta(f.getByText('Período por', { exact: true })); await pausa(p, 700); await tenta(f.locator('select').filter({ hasText: 'Todos (CR + CP)' })); await pausa(p, 700);
    await tenta(f.getByText(/Colunas do relatório/)); await pausa(p, 700); await tenta(f.getByText(/PDF \(abre para imprimir\)/)); await pausa(p, 600); await tenta(f.getByText(/XLSX \(baixa o arquivo\)/)); await shot('cpcr');
  });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula44-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
