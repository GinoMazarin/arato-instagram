// Aula 46: pendências fiscais, GNRE e triangulação. Fiscal → Controle → Pendências Fiscais (lista real: descrição, fornecedor e valor
// borrados entre os eventos pend-ini e pend-fim). GNRE → + Nova GNRE: 10012-8 DIFAL aquisição em outra UF, MT, "NF 1234 — Agro Insumos
// Exemplo", 12/2026, R$ 450,00, venc. 10/01/2027, Rascunho → Criar GNRE. Triangulação de NF → Venda a Ordem: CTR-2026/006, soja,
// 5.000 sc a R$ 118,00, Agropecuária Boa Esperança → Trading Exemplo S.A. → Trading Destino Exemplo Ltda (fictícia, CNPJ 22.333.444/0001-81)
// → Salvar e gerar documentos (só o registro, NF-es ficam pendentes; nada vai à SEFAZ).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.80,1.54,1.91,1.96,12.46,7.05,6.53,2.12,8.83,9.22,7.26,6.66,7.60,9.14,6.16,11.00,4.34').split(',').map(Number);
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
  const FIS = () => p.getByText('Fiscal', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Nova GNRE|Nova Triangulação/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula46-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;




  const ctrl = async item => { await p.mouse.move(700, 300); await clicar(p, FIS(), 300); await pausa(p, 500); await clicar(p, dlg('Controle'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Controle')); await clicar(p, dlg('Controle'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Pendências Fiscais'), 300); ev('pend-ini'); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.getByText('Entrada em Estoque').first()); await pausa(p, 1500); await tenta(p.locator('select').filter({ hasText: 'Abastecimento' })); await pausa(p, 1500);
    for (const a of [/^Aguardando NF/, /^NF Recebida/, /^Dispensada/]) { await tenta(p.getByRole('button', { name: a })); await pausa(p, 900); } });
  await fala(6, async () => { await tenta(p.getByRole('button', { name: 'Anexar NF' }).first()); await pausa(p, 2500); await tenta(p.getByRole('button', { name: '🗑' }).first()); });
  await fala(7, async () => { await ctrl('GNRE'); ev('pend-fim'); });
  await fala(8, async () => { await pausa(p, 500); await clicar(p, V(p.getByRole('button', { name: /Nova GNRE/ })), 600); });
  await fala(9, async () => {
    await sel(V(m().locator('select').filter({ hasText: '10012-8' })), '10012-8 — ICMS — Diferencial de Alíquota — Aquisição em outra UF (contribuinte)', 800);
    await sel(V(m().locator('select').nth(1)), 'MT', 600);
  });
  await fala(10, async () => {
    await digita(V(m().getByPlaceholder(/^Ex: 3525/)), 'NF 1234 — Agro Insumos Exemplo', 300, 45);
    await digita(V(m().getByPlaceholder('mm/aaaa')), '122026', 300, 90);
    await digita(V(m().getByPlaceholder('0,00')), '450,00', 300, 100);
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '10012027', 300, 80);
  });
  await fala(11, async () => { await tenta(m().locator('select').filter({ hasText: 'Rascunho' })); await pausa(p, 900); await shot('gnre');
    const sv = V(m().getByRole('button', { name: /Criar GNRE/ })); if (process.env.GNRE_SALVA === '1') { await clicar(p, sv, 500); await conf(); } else { await moverPara(p, sv); await pausa(p, 1500); } });
  // Criar GNRE dá erro 400 (Banco de Dúvidas 84) e Triangulação de NF está desabilitada no menu (85): a aula termina na GNRE.
  if (process.env.TRI !== '1') { await pausa(p, 1200); const video = p.video(); await ctx.close(); await b.close(); const caminho = await video.path();
    fs.writeFileSync(`${SAIDA}/aula46-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
    console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos })); return; }
  await fala(12, async () => { await pausa(p, 600); await tenta(p.getByText(/450,00/).first()); await pausa(p, 800); await ctrl('Triangulação de NF'); });
  await fala(13, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Triangulação/ })), 800); await clicar(p, V(m().getByText('Venda a Ordem', { exact: true })), 900); await tenta(m().getByText(/3 NF-es: 6101/)); await pausa(p, 800); await clicar(p, V(m().getByRole('button', { name: /Próximo/ })), 600); });
  await fala(14, async () => {
    await digita(V(m().getByPlaceholder('Ex: 001/2026')), 'CTR-2026/006', 300, 70);
    await tenta(m().locator('select').filter({ hasText: 'Milho 1ª' }));
    await digita(V(m().getByPlaceholder('0', { exact: true })), '5000', 300, 100);
    await digita(V(m().getByPlaceholder('0,00')), '118,00', 300, 100);
  });
  await fala(15, async () => {
    await clicar(p, V(m().getByText('— Selecionar —')), 500); await clicar(p, V(m().getByText('Agropecuária Boa Esperança', { exact: true })), 500);
    const ss = m().locator('select').filter({ hasText: 'Trading Exemplo' });
    await sel(V(ss.nth(0)), 'Trading Exemplo S.A.', 600); await sel(ss.filter({ visible: true }).nth(1), 'Trading Destino Exemplo Ltda', 600);
    await clicar(p, V(m().getByRole('button', { name: /Próximo/ })), 600);
  });
  await fala(16, async () => { await pausa(p, 800); for (const c of ['CFOP 5101', 'CFOP 5108', 'CFOP 5923']) { await tenta(m().getByText(c, { exact: true })); await pausa(p, 900); } await shot('tri');
    const sv = V(m().getByRole('button', { name: /Salvar e gerar documentos/ }));
    if (process.env.TRI_SALVA === '1') { await clicar(p, sv, 500); await conf(); } else { await moverPara(p, sv); await pausa(p, 1500); const c = V(m().getByRole('button', { name: /^(Cancelar|✕)$/ })); if (await c.count()) await clicar(p, c, 500); else await p.keyboard.press('Escape'); } });
  // Salvar triangulação dá 404 (tabela triangulacoes inexistente, Banco de Dúvidas 96): fala 17 só com TRI_SALVA=1.
  if (process.env.TRI_SALVA === '1') await fala(17, async () => { await pausa(p, 800); await tenta(p.getByText(/CTR-2026\/006/).first()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula46-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
