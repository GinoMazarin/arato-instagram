// Aula 28b: relatórios. Comercial & Logística → Relatórios → Pedidos de Compra → Abrir Filtro e Gerar (Agro Insumos Exemplo Ltda,
// Por Pedido, Sintético, PDF) → Gerar Relatório (aberto na mesma aba); Expedição → Romaneios de Saída (agrupado por contrato);
// Comercialização → Contratos de Grãos → aba Posição de Estoque. Só leitura. Locução audio28b (f2 da Aula 29).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.99,2.85,1.85,1.93,12.51,13.48,6.90,8.67,7.26,11.13,7.47,12.64').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  // O relatório de pedidos abre numa aba nova (window.open + document.write); na gravação ele abre na mesma aba.
  await ctx.addInitScript(() => { window.open = function () { return window; }; });
  // Trava: nenhuma chamada de emissão/transmissão (SEFAZ, ANTT, CIOT) sai do navegador durante a gravação.
  await ctx.route(/./, r => { const q = r.request(); if (!['GET', 'HEAD'].includes(q.method()) && /sefaz|antt|transmit|emitir|autoriz|ciot/i.test(q.url())) { console.error('BLOQUEADO', q.url()); return r.abort(); } return r.fallback(); });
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

  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const ov = () => p.locator('[data-arato-overlay="true"]').filter({ visible: true }).last();
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 5500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Relatórios'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Pedidos de Compra'), 400); });
  await fala(5, async () => { await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Abrir Filtro e Gerar/ })), 500); await pausa(p, 1200); await tenta(ov().getByText(/Status — marque/i).first()); await pausa(p, 1500); await tenta(ov().locator('select').nth(1)); await pausa(p, 1000); await tenta(ov().getByText(/Ano safra/i).first()); await pausa(p, 800); await sel(V(ov().locator('select').filter({ hasText: 'Todos os fornecedores' })), { label: 'Agro Insumos Exemplo Ltda' }, 800); });
  await fala(6, async () => { await tenta(ov().getByText('Por Pedido', { exact: true })); await pausa(p, 2000); await tenta(ov().getByText(/^Consolidado por Insumo/)); await pausa(p, 4000); await tenta(ov().getByText(/^Sintético/)); await pausa(p, 1500); await tenta(ov().getByText(/^Analítico/)); });
  await fala(7, async () => { await tenta(ov().getByText(/^PDF/)); await pausa(p, 1200); await tenta(ov().getByText(/^XLSX/)); await pausa(p, 1200); await clicar(p, V(ov().getByRole('button', { name: 'Gerar Relatório' })), 600); await pausa(p, 2500); await p.addScriptTag({ content: SELO }).catch(() => {}); });
  await p.screenshot({ path: `${SAIDA}/aula28b-pedidos.png` });
  await fala(8, async () => { await tenta(p.getByText(/^PEDIDO Nº/).first()); await pausa(p, 1500); await tenta(p.getByText(/^PRODUTOS/).first()); await pausa(p, 2500); await tenta(p.getByText(/^PARCELAS/).first()); });
  await fala(9, async () => { await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' }); await pausa(p, 800); await clicar(p, CL(), 300); await clicar(p, dlg('Expedição'), 300); await clicar(p, dlg('Romaneios de Saída'), 300); });
  await fala(10, async () => { await pausa(p, 1500); await tenta(V(p.locator('select').filter({ hasText: 'Fazenda Boa Esperança' }))); await pausa(p, 1200); await tenta(p.getByText(/Contrato CTR-2026\/006/).first()); await pausa(p, 1000); const g = V(p.getByText(/Contrato CTR-2026\/006/)); if (await g.count()) { await clicar(p, g, 500); await pausa(p, 1500); } await tenta(p.getByRole('button', { name: 'Imprimir' })); });
  await p.screenshot({ path: `${SAIDA}/aula28b-romaneios.png` });
  await fala(11, async () => { await clicar(p, CL(), 300); await clicar(p, dlg('Comercialização'), 300); await clicar(p, dlg('Contratos de Grãos'), 300); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: 'Posição de Estoque' })), 500); });
  await fala(12, async () => { await pausa(p, 800); await tenta(p.getByText(/^Contratado/).first()); await pausa(p, 2000); await tenta(p.getByText(/^Entregue \(sc\)/).first()); await pausa(p, 2000); await tenta(p.getByText(/^Saldo \(sc\)/).first()); await pausa(p, 2000); await tenta(p.getByText('64.923,74').first()); });
  await p.screenshot({ path: `${SAIDA}/aula28b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula28b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
