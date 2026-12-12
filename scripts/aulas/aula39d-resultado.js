// Aula 39, partes D e E (falas finais): TELA=folha mostra a folha Dez/2026 fechada (salários e guias gerados);
// TELA=pagar mostra os títulos da folha no Contas a Pagar. Navegação antes de inicioUtil (cortada). Gravar com LANG=pt_BR.UTF-8.
const { abrir, pausa, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const TELA = process.env.TELA || 'folha';
const DUR = TELA === 'folha' ? 11.55 : 7.72;
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const avisos = [];
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  await p.goto('https://web.arato.agr.br/financeiro/' + (TELA === 'folha' ? 'folha' : 'pagar'), { waitUntil: 'networkidle' }); await pausa(p, 3500);
  if (TELA === 'folha') await escolher(p, V(p.locator('select').filter({ hasText: 'Todos os empregadores' })), { label: 'Agropecuária Boa Esperança' }, 2500).catch(() => {});
  await p.mouse.move(900, 750); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000; const marcas = [{ i: 1, t: inicioUtil + 0.2 }];
  await pausa(p, 600);
  if (TELA === 'folha') { const l = V(p.locator('tr').filter({ hasText: 'Dez/2026' })); await tenta(l.getByText(/Fechado/)); await pausa(p, 2500); await tenta(l.getByText(/6\.637,18/)); await pausa(p, 2500); await tenta(l.getByText(/1\.956,40/)); await pausa(p, 3000); }
  else { await tenta(p.getByText('Salário Dez/2026 — Maria Exemplo Souza').filter({ visible: true })); await pausa(p, 1800); await tenta(p.getByText('FGTS Dez/2026', { exact: true }).filter({ visible: true })); await pausa(p, 1500); await tenta(p.getByText('INSS Patronal Dez/2026', { exact: true }).filter({ visible: true })); await pausa(p, 1500); }
  const fim0 = (Date.now() - t0) / 1000; if (fim0 < inicioUtil + DUR + 1.5) await pausa(p, (inicioUtil + DUR + 1.5 - fim0) * 1000);
  await p.screenshot({ path: `${SAIDA}/aula39d-${TELA}.png` });
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39d-${TELA}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
