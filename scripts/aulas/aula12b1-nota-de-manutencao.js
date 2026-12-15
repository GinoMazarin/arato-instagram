// Aula 12b, parte A: manutenção de máquina pela nota de fornecedor (layout novo, dock). Documentos Fiscais → Entradas →
// Notas de Fornecedores → + Nova NF de Produtos → Manual, tipo Peças / Manutenção; NF 7002 da Agro Insumos Exemplo Ltda,
// R$ 1.400,00 (regravada em 15/12/2026; a 1ª gravação lançou a NF 7001, troca de óleo, R$ 850,00), boleto 10/01/2027, operação 2.01.01.03.001 Manutenção de Máq./Equip./Implem., Agropecuária Boa Esperança,
// Safra 2026/2027, Soja 26/27 Boa Esperança; item "REVISAO DE 500 HORAS" 1 UN × R$ 1.400,00, CC 2 Manutenção de Máquinas,
// apropriação Maquinário, máquina Trator 01, Preventiva, horímetro 1.250 h. SALVAR=0: preenche e exclui o rascunho em vez de processar. Locução audio12b1
// (f2–f4 da Aula 24).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.28,2.27,2.09,2.35,7.18,10.00,14.81,17.24,8.39,5.69').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  await ctx.route(/sefaz|antt|transmit|emitir|autoriz|ciot/i, r => r.request().method() === 'GET' ? r.continue() : r.abort());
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

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 5500); await moverPara(p, dock('Documentos Fiscais')); });
  await fala(2, async () => { await clicar(p, dock('Documentos Fiscais'), 400); });
  await fala(3, async () => { await clicar(p, dock(/^Entradas$/), 400); });
  await fala(4, async () => { await clicar(p, dock('Notas de Fornecedores'), 400); });
  await fala(5, async () => { await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Nova NF de Produtos/ })), 700); await pausa(p, 700); await clicar(p, V(m().getByRole('button', { name: /Manual/ })), 900); await selOp('Peças / Manutenção', 'Peças / Manutenção', 1200); await tenta(m().getByText(/Cada item é vinculado/)); });
  await fala(6, async () => {
    await digita(V(m().getByText(/^Número da NF/)).locator('xpath=following::input[1]'), '7002', 600, 180);
    await clicar(p, V(m().getByText('Selecionar do cadastro…')), 1200); await p.keyboard.type('Agro Ins', { delay: 60 }); await pausa(p, 900);
    await clicar(p, p.getByText('Agro Insumos Exemplo Ltda', { exact: true }).filter({ visible: true }).last(), 500);
    await digita(V(m().getByText(/^Valor Produtos/)).locator('xpath=following::input[1]'), '1400,00', 1200, 150);
  });
  await fala(7, async () => {
    await selOp('A Prazo — Boleto', 'A Prazo — Boleto', 1000);
    const vc = V(m().getByText(/^Vencimento da CP/)).locator('xpath=following::input[1]'); await clicar(p, vc, 700); await p.keyboard.press('Control+A'); await vc.pressSequentially('10012027', { delay: 110 });
    await centro(V(m().getByText('— nenhuma —'))); await clicar(p, V(m().getByText('— nenhuma —')), 900); await p.keyboard.type('MANUT', { delay: 90 }); await pausa(p, 700);
    await clicar(p, p.getByText(/2\.01\.01\.03\.001 — MANUTENÇÃO DE MAQ/).filter({ visible: true }).last(), 600);
    await selOp('Agropecuária Boa Esperança', 'Agropecuária Boa Esperança — 98.765.432/0001-98', 800);
    await selOp('Safra 2026/2027', 'Safra 2026/2027', 800);
    await selOp('Soja 26/27 Boa Esperança', 'Soja 26/27 Boa Esperança', 800);
    await p.screenshot({ path: `${SAIDA}/aula12b1-cab.png` });
    await centro(V(m().getByRole('button', { name: /Próximo: Itens/ }))); await clicar(p, V(m().getByRole('button', { name: /Próximo: Itens/ })), 600); await conf();
  });
  await fala(8, async () => {
    await pausa(p, 800);
    await selOp('Manutenção de Máquinas e Implementos', '🔧 2 — Manutenção de Máquinas e Implementos', 1500);
    await selOp('Maquinário', 'Maquinário', 1500);
    await selOp('Selecionar máquina', 'Trator 01', 1200);
    await selOp('Preventiva', 'Preventiva', 1200);
    await digita(V(m().getByPlaceholder('Leitura no serviço')), '1250', 800, 150);
  });
  await fala(9, async () => {
    await digita(V(m().getByPlaceholder('Descrição')), 'REVISAO DE 500 HORAS', 500, 60);
    await digita(V(m().getByPlaceholder('0,000')), '1', 700, 150);
    await digita(V(m().getByPlaceholder('0,00000')), '1400,00', 700, 150);
    await m().getByText('Itens da remessa').first().click({ force: true }); await pausa(p, 600);
    await clicar(p, V(m().getByRole('button', { name: /Aplicar este centro de custo/ })), 600);
    await tenta(m().getByText(/Total itens/));
  });
  await p.screenshot({ path: `${SAIDA}/aula12b1-itens.png` });
  await fala(10, async () => {
    if (SALVAR) { await clicar(p, V(m().getByRole('button', { name: /Processar NF/ })), 700); await conf(); await pausa(p, 1500); await tenta(p.getByText('Agro Insumos Exemplo Ltda').first()); }
    else { await moverPara(p, V(m().getByRole('button', { name: /Processar NF/ }))); await clicar(p, V(m().getByRole('button', { name: /Excluir/ })), 600); await pausa(p, 800); const c = V(p.getByRole('button', { name: /^Excluir$|Confirmar/ }).last()); if (await c.count()) await c.click(); }
  });
  await p.screenshot({ path: `${SAIDA}/aula12b1-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula12b1-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
