// Aula 41, parte D (falas 12–14): extrato conciliado e Posição Bancária. Parte C = falas 9–11. Antes: parte B (falas 8–14): conciliação do extrato já importado (Histórico → Ver conciliação; "Vincular" na linha de R$ 2.400,00
// é clicado antes de inicioUtil, porque a parte A já mostra esse clique). Busca "Armazém" → marca o título → ✓ Baixar e Conciliar;
// tarifa R$ 45,90 → + Tesouraria → OG Tarifas bancárias → "Fazer o mesmo sempre" → Salvar e Conciliar → Posição Bancária.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '3.32,6.77,7.44').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => { const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 }); try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } const resto = DUR[i - 12] * 1000 + 500 - (Date.now() - ini); if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`); };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const DOCK = t => V(p.getByText(t, { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const shot = n => p.screenshot({ path: `${SAIDA}/aula41d-${n}.png` });

  await p.goto('https://web.arato.agr.br/financeiro/conciliacao', { waitUntil: 'networkidle' }); await pausa(p, 3000);
  await V(p.getByText(/^Histórico \(/)).click(); await pausa(p, 1500);
  const lin = p.locator('div, tr').filter({ hasText: /12\/12\/2026 a 12\/12\/2026/ }).filter({ has: p.getByText('Ver conciliação', { exact: true }) }).last();
  await lin.getByText('Ver conciliação', { exact: true }).click(); await pausa(p, 3000);
  await p.mouse.move(700, 600); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(12, async () => { await pausa(p, 600); await tenta(p.getByText(/TARIFA PACOTE/).last()); await pausa(p, 800); await shot('conciliado'); });
  await fala(13, async () => { await fecha(); await p.mouse.move(700, 300); await pausa(p, 300); await clicar(p, DOCK('Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios Financeiros'), 300); await pausa(p, 500); await clicar(p, dlg('Posição Bancária'), 300); await pausa(p, 1500); if (!/relatorios/.test(p.url())) { avisos.push('dock falhou, goto'); await p.goto('https://web.arato.agr.br/financeiro/relatorios?aba=posicao', { waitUntil: 'networkidle' }); } });
  await fala(14, async () => { await pausa(p, 1200); await fecha(); await tenta(p.getByText('Sicredi Conta Movimento').last()); await pausa(p, 1500); await tenta(p.getByText(/Saldo Atual/).first()); await pausa(p, 1200); await tenta(p.getByText(/Saldo Projetado/).first()); });
  await shot('final');
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula41d-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
