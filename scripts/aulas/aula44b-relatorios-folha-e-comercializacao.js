// Aula 44b: relatórios da folha e posição de comercialização (layout novo, dock). Só leitura. Financeiro → Relatórios
// Financeiros → Folha de Pagamento → Abrir filtro e gerar → Ver na tela (João Exemplo da Silva, Maria Exemplo Souza e Pedro
// Motorista Exemplo, fictícios); Financeiro → Relatórios Financeiros → Posição de Comercialização → comprador Trading
// Exemplo S.A., analítico, PDF (abre na mesma aba; window.open e window.print neutralizados). Locução audio44b (f2 da Aula 36).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.26,1.57,2.87,1.85,9.04,11.86,7.18,9.90,11.49,4.96,2.87,2.85,19.85,14.71').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  await ctx.addInitScript(() => { window.open = function () { return window; }; window.print = function () {}; });
  const ROTA = 1;
  await ctx.route(/sefaz|antt|transmit|emitir|autoriz|ciot/i, r => { if (r.request().method() === 'GET') return r.continue(); avisos.push('BLOQUEADO ' + r.request().url()); return r.abort(); });
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const dock = t => V(t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const digita = async (loc, txt, antes = 400, delay = 110) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const selOp = async (texto, label, d = 900) => { const s = V(m().locator('select').filter({ has: p.locator('option', { hasText: texto }) })); await centro(s); await escolher(p, s, { label }, d); };
  const conf = async () => { await pausa(p, 600); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); for (let k = 0; k < 8 && !(await c.count()); k++) await pausa(p, 400); if (await c.count()) await clicar(p, c, 900); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const FIN = () => dock('Financeiro');
  const ver = async (lista, d = 700) => { for (const t of lista) { await tenta(typeof t === 'string' ? m().getByText(t, { exact: true }) : m().getByText(t)); await pausa(p, d); } };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 4500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Relatórios Financeiros'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Folha de Pagamento'), 400); });
  await fala(5, async () => { await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Abrir filtro e gerar/ })), 700); await pausa(p, 800); await ver(['Remuneração mês a mês', 'Por funcionário', 'Rescisões'], 900); });
  await fala(6, async () => { await ver([/^Competência de/, 'Remuneração', 'Benefícios', 'Descontos', 'Encargos do empregador'], 1000); await centro(V(m().getByText('Folha mensal', { exact: true }))); await ver(['Folha mensal', '13º salário'], 900); });
  await fala(7, async () => { await ver([/^Empregador/, /^Fazenda/, /^Área/, /^Funcionário/, /Só folhas fechadas/], 900); });
  await fala(8, async () => {
    await ver(['Quadro — modalidades em colunas', /1º nível — Funcionário/], 1000);
    const vt = V(m().getByText('Ver na tela', { exact: true })); await centro(vt); await clicar(p, vt, 600);
    await clicar(p, V(m().getByRole('button', { name: 'Gerar relatório' })), 800);
  });
  await fala(9, async () => {
    await pausa(p, 1500);
    for (const t of ['Salário (carteira)', '13º salário', 'Verbas rescisórias', 'INSS do funcionário', 'Maria Exemplo Souza', 'Total geral']) { await tenta(p.locator('table').getByText(t, { exact: true }).first()); await pausa(p, 1000); }
  });
  await p.screenshot({ path: `${SAIDA}/aula44b-folha.png` });
  await fala(10, async () => { await pausa(p, 2200); await clicar(p, FIN(), 400); });
  await fala(11, async () => { await clicar(p, dlg('Relatórios Financeiros'), 400); });
  await fala(12, async () => { await clicar(p, dlg('Posição de Comercialização'), 400); });
  await fala(13, async () => {
    await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: /Abrir Filtro e Gerar/ })), 700); await pausa(p, 800);
    await ver(['PRODUTO'], 600);
    await escolher(p, V(m().locator('select').filter({ has: p.locator('option', { hasText: 'Trading Exemplo S.A.' }) })), { label: 'Trading Exemplo S.A.' }, 1000);
    await ver([/^STATUS/, 'ANO SAFRA', /^DATA CONTRATO DE/], 1100);
    await clicar(p, V(m().getByText('Analítico (+ contratos)')), 900); await ver(['PDF (imprimir)', 'XLSX (baixar)'], 900);
    await clicar(p, V(m().getByRole('button', { name: 'Gerar Relatório' })), 1000);
    await pausa(p, 2500); await p.addScriptTag({ content: SELO }).catch(() => {});
  });
  await p.screenshot({ path: `${SAIDA}/aula44b-com.png` });
  await fala(14, async () => {
    for (const t of [/^Total Contratado/, /^Total Entregue/, /^Saldo a Entregar/, 'Resumo por Produto', 'CTR-2026/006', 'CTR-2026/010']) { await tenta(typeof t === 'string' ? p.getByText(t, { exact: true }) : p.getByText(t)); await pausa(p, 1300); }
    await tenta(p.getByText(/Imprimir \/ Salvar PDF/));
  });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula44b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
