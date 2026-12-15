// Aula 33b: pesagem avulsa e estoque de grãos (layout novo, dock). Comercial & Logística → Pesagem Avulsa → + Nova Pesagem
// (Tara): Saída, placa EXE2B34, Motorista Exemplo, Milho, Vizinho Exemplo (fictícios), tara 14.800 kg; Pesar Bruto 41.800 kg,
// líquido 27.000 kg; Finalizadas. Relatórios → Estoque de Grãos (Posição, Movimentações, Quebra Técnica, Qualidade,
// Configuração, sem criar regra). Estoque → Romaneios de Terceiros (relatório com filtro de origem; regravado em 15/12/2026). SALVAR=0 não grava; INICIO=10 grava só o estoque.
// Locução audio33b (f2 e f11 da Aula 28b).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.75,2.85,1.88,10.21,8.07,11.00,6.97,12.38,8.12,4.60,1.85,1.96,14.08,10.34,9.95,14.65').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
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
  const CL = () => dock('Comercial & Logística');
  const ph = t => V(m().getByPlaceholder(t));
  const INICIO = Number(process.env.INICIO || 1);
  if (INICIO <= 1) {
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 3500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Pesagem Avulsa'), 400); });
  await fala(4, async () => {
    await pausa(p, 2000); await tenta(p.getByText('Nenhuma pesagem aguardando peso bruto.')); await pausa(p, 1000);
    await clicar(p, V(p.getByRole('button', { name: /Nova Pesagem/ })), 700); await pausa(p, 900);
    await tenta(m().getByText('Neutra', { exact: true })); await pausa(p, 500); await tenta(m().getByText('Entrada', { exact: true })); await pausa(p, 500);
    await clicar(p, V(m().getByText('Saída', { exact: true })), 500);
  });
  await fala(5, async () => {
    await digita(ph('AAA-0000'), 'EXE2B34', 300, 90); await digita(ph('Nome do motorista'), 'Motorista Exemplo', 300, 50);
    await digita(ph('Soja, Milho, Algodão…'), 'Milho', 300, 80); await digita(ph('Nome ou razão social'), 'Vizinho Exemplo', 300, 50);
  });
  await fala(6, async () => {
    await digita(ph('0,00'), '14800', 500, 160); await pausa(p, 600);
    await tenta(m().getByText('✏ Manual')); await pausa(p, 600); await tenta(m().getByText('🔌 Balança')); await pausa(p, 600);
    const sv = V(m().getByRole('button', { name: /Salvar Tara/ }));
    if (SALVAR) { await clicar(p, sv, 600); await conf(); } else { await moverPara(p, sv); }
  });
  await fala(7, async () => {
    await pausa(p, 1200); await tenta(p.getByText('EXE2B34').first()); await pausa(p, 1000); await tenta(p.getByText(/^14\.800,00 kg$/).first()); await pausa(p, 900); await tenta(p.getByText('Aguardando', { exact: true }).first()); await pausa(p, 700);
    if (SALVAR) await clicar(p, V(p.getByRole('button', { name: /Pesar Bruto/ })), 600);
  });
  await fala(8, async () => {
    if (!SALVAR) return;
    await digita(ph('0,00'), '41800', 600, 160); await pausa(p, 800);
    await tenta(m().getByText(/^27\.000,00 kg$/)); await pausa(p, 1500);
    await clicar(p, V(m().getByRole('button', { name: /Finalizar Pesagem/ })), 600); await conf();
  });
  await p.screenshot({ path: `${SAIDA}/aula33b-bruto.png` });
  await fala(9, async () => {
    await pausa(p, 800); await clicar(p, V(p.getByText(/^Finalizadas/)), 600); await pausa(p, 1200);
    const r = p.locator('tr').filter({ hasText: 'EXE2B34' }).first();
    for (const t of [/^14\.800,00 kg$/, /^41\.800,00 kg$/, /^27\.000,00 kg$/]) { await tenta(r.getByText(t)); await pausa(p, 700); }
    await tenta(r.getByText(/Ticket/)); await pausa(p, 600); await tenta(r.getByText(/Romaneio/));
  });
  await p.screenshot({ path: `${SAIDA}/aula33b-finalizadas.png` });
  }
  await fala(10, async () => { await pausa(p, 2000); await clicar(p, CL(), 400); });
  await fala(11, async () => { await clicar(p, dlg('Relatórios'), 400); });
  await fala(12, async () => { await clicar(p, dlg('Estoque de Grãos'), 400); });
  await fala(13, async () => {
    await pausa(p, 1200);
    await escolher(p, V(p.locator('select').filter({ has: p.locator('option', { hasText: 'Fazenda Boa Esperança' }) })), { label: 'Fazenda Boa Esperança' }, 900); await pausa(p, 1500);
    const r = p.locator('tr').filter({ hasText: 'Silo Boa Esperança' }).first();
    await tenta(r.getByText('Soja', { exact: true })); await pausa(p, 1200); await tenta(r.getByText(/Silo Boa Esperança/)); await pausa(p, 1200);
    for (const t of ['Entradas (sc)', 'Quebra (sc)', 'Saídas (sc)', 'Saldo (sc)']) { await tenta(p.getByText(t, { exact: true })); await pausa(p, 900); }
  });
  await fala(14, async () => {
    await clicar(p, V(p.getByText('Movimentações', { exact: true })), 400); await pausa(p, 1200); await tenta(p.getByText('Romaneio', { exact: true }).first()); await pausa(p, 900); await tenta(p.getByText('Contrato', { exact: true }).first());
    await clicar(p, V(p.getByText('Quebra Técnica', { exact: true })), 500); await pausa(p, 1200);
    await clicar(p, V(p.getByText('Qualidade', { exact: true })), 500); await pausa(p, 600); await tenta(p.getByText(/^14,00%$/).first());
  });
  await fala(15, async () => {
    await clicar(p, V(p.getByText('Configuração', { exact: true })), 400); await pausa(p, 1200);
    await tenta(p.getByText('Quebra %', { exact: true })); await pausa(p, 1000); await tenta(p.getByText('+ Adicionar regra')); await pausa(p, 1000); await tenta(p.getByText(/Valores típicos/));
  });
  await fala(16, async () => {
    await clicar(p, CL(), 400); await pausa(p, 500); await clicar(p, dlg('Estoque'), 400); await pausa(p, 500); await clicar(p, dlg('Romaneios de Terceiros'), 400);
    await pausa(p, 1500); await tenta(p.getByText('Entrada (Romaneios de Terceiros)')); await pausa(p, 1200); for (const t of ['Fazenda', 'Ano Safra', 'Ciclo', 'Origem', 'Status']) { await tenta(p.getByText(t, { exact: true }).first()); await pausa(p, 700); } await tenta(p.getByText('Romaneios de Terceiros', { exact: true }).last());
  });
  await p.screenshot({ path: `${SAIDA}/aula33b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula33b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
