// Aula 51b: Painel de Notas e venda avulsa (layout novo, dock). Documentos Fiscais → Painel de Notas (abas, filtros, NF-e 000003
// em rascunho); Documentos Fiscais → Saídas → Venda Avulsa → + Nova NF-e Avulsa: Agropecuária Boa Esperança, Safra 2026/2027,
// destinatário Trading Exemplo S.A. (fictício), Venda de Produção interna PJ (CFOP 5.101), Venda para Industrialização,
// 100 sc de soja a R$ 120,00; Salvar e enviar ao painel (rascunho). NUNCA clica em Emitir agora nem em Espelho; a rota de
// SEFAZ/emissão é bloqueada. SALVAR=0 cancela em vez de salvar. Locução audio51b (f2 da Aula 24).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR !== '0';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.92,2.27,1.83,16.04,10.76,4.55,4.34,2.30,1.65,12.20,10.42,8.25,10.03,6.53,8.70,5.96').split(',').map(Number);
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
  const selP = async (texto, label, d = 900) => { const s = V(p.locator('select').filter({ has: p.locator('option', { hasText: texto }) })); await centro(s); await escolher(p, s, { label }, d); };
  const aba = t => V(p.getByText(t, { exact: true }));
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 4200); await moverPara(p, dock('Documentos Fiscais')); });
  await fala(2, async () => { await clicar(p, dock('Documentos Fiscais'), 400); });
  await fala(3, async () => { await clicar(p, dlg('Painel de Notas'), 400); });
  await fala(4, async () => {
    await pausa(p, 1500);
    for (const t of [/^Notas de Venda/, /^Notas de Remessa/, /^Nota de Devolução/, /^NF de Transferência/, /^Cancelamento de Nota/, /^Nota de Complemento/]) { await tenta(p.getByText(t)); await pausa(p, 700); }
    for (const t of [/^Autorizadas/, /^Rejeitadas/, /^Em digitação/]) { await tenta(p.getByText(t)); await pausa(p, 900); }
  });
  await fala(5, async () => { for (const t of [/^NF-e 000003/, 'Trading Exemplo S.A.', /^Venda de Produção/, 'R$ 59.000,00', /Rascunho/]) { await tenta(typeof t === 'string' ? p.getByText(t, { exact: true }) : p.getByText(t)); await pausa(p, 1300); } });
  await fala(6, async () => { await tenta(p.getByText('Certificado Digital', { exact: true })); await pausa(p, 1200); await tenta(p.getByText(/^Contingência/)); });
  await fala(7, async () => { await pausa(p, 1500); await clicar(p, dock('Documentos Fiscais'), 400); });
  await fala(8, async () => { await clicar(p, dlg('Saídas'), 400); });
  await fala(9, async () => { await clicar(p, dlg('Venda Avulsa'), 400); });
  await fala(10, async () => {
    await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: /Nova NF-e Avulsa/ })), 700); await pausa(p, 1000);
    await clicar(p, V(p.getByText('— selecione —')), 1200); await pausa(p, 400); await clicar(p, V(p.getByText(/^Agropecuária Boa Esperança/)), 500);
    await selP('Safra 2026/2027', 'Safra 2026/2027', 1200);
    await clicar(p, V(p.getByRole('button', { name: /Próxima/ })), 1000);
  });
  await fala(11, async () => {
    await selP('Trading Exemplo S.A.', 'Trading Exemplo S.A. · 12.345.678/0001-95', 1200);
    await pausa(p, 800); await tenta(p.getByPlaceholder('00.000.000/0001-00')); await pausa(p, 1000); await tenta(p.getByPlaceholder('ex: 5106224')); await pausa(p, 1000);
    await clicar(p, V(p.getByRole('button', { name: /Próxima/ })), 800);
  });
  await fala(12, async () => {
    await selP('Venda de Produção — Interna (mesma UF) / Produtor PJ (CFOP 5.101)', 'Venda de Produção — Interna (mesma UF) / Produtor PJ (CFOP 5.101)', 1200);
    await pausa(p, 800); await selP('Venda para Industrialização', 'Venda para Industrialização', 1200);
  });
  await fala(13, async () => {
    await clicar(p, V(p.getByRole('button', { name: /^\+ Item$/ })), 600); await pausa(p, 800);
    await clicar(p, V(p.getByText('— Produto agrícola —')), 600); await pausa(p, 600); await clicar(p, V(p.getByText(/^Soja — NCM/)), 500);
    const linha = p.locator('tr').filter({ has: p.getByPlaceholder('0,0000') }).last();
    const Q = V(linha.getByPlaceholder('0', { exact: true })); await digita(Q, '100', 700, 150);
    await digita(V(linha.getByPlaceholder('0,0000')), '1200000', 600, 120);
    const un = V(linha.locator('select').filter({ has: p.locator('option', { hasText: 'ton' }) })); await escolher(p, un, { label: 'sc' }, 600);
    avisos.push('unid=' + await un.evaluate(e => e.options[e.selectedIndex] && e.options[e.selectedIndex].text).catch(e => 'erro'));
    await p.getByText('Itens da Nota', { exact: true }).first().click({ force: true }); await pausa(p, 500);
    await tenta(p.getByText(/^Total: R\$/));
  });
  await p.screenshot({ path: `${SAIDA}/aula51b-itens.png` });
  await fala(14, async () => { await clicar(p, aba('Transporte'), 400); await pausa(p, 1500); await tenta(p.getByPlaceholder('ABC1234')); await pausa(p, 800); await clicar(p, aba('Referências e observações'), 400); await pausa(p, 800); await tenta(p.getByPlaceholder('Informações adicionais que aparecerão na nota…')); });
  await fala(15, async () => {
    const sv = V(p.getByRole('button', { name: 'Salvar e enviar ao painel' }));
    if (SALVAR) { await clicar(p, sv, 600); await conf(); await pausa(p, 1500); await tenta(p.getByRole('button', { name: 'Emitir agora' })); }
    else { await moverPara(p, sv); await pausa(p, 1500); await tenta(p.getByRole('button', { name: 'Emitir agora' })); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  });
  await p.screenshot({ path: `${SAIDA}/aula51b-salvo.png` });
  await fala(16, async () => {
    if (!(await p.locator('dialog[open]').count())) { await clicar(p, dock('Documentos Fiscais'), 300); }
    await clicar(p, dlg('Painel de Notas'), 300); await pausa(p, 1500);
    await tenta(p.getByText(/R\$ 12\.000,00/)); await pausa(p, 1000); await tenta(p.getByText(/Em digitação/));
  });
  await p.screenshot({ path: `${SAIDA}/aula51b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula51b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
