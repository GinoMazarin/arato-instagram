// Aula 38, parte C (falas 18–19): Previsão de Gastos → aba Previsto × Realizado → período 01/01/2026 a 31/12/2027 → Gerar.
// Navegação antes de inicioUtil (cortada). Gravar com LANG=pt_BR.UTF-8 para as datas saírem dd/mm/aaaa.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [3.00, 6.60];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => { const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 }); try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } const resto = DUR[i - 18] * 1000 + 500 - (Date.now() - ini); if (resto > 0) await pausa(p, resto); };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  await p.goto('https://web.arato.agr.br/financeiro/previsoes', { waitUntil: 'networkidle' }); await pausa(p, 3000); await p.mouse.move(900, 600); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;
  await fala(18, async () => { await clicar(p, V(p.getByText('Previsto × Realizado', { exact: true })), 500); });
  await fala(19, async () => { await pausa(p, 600); const ate = V(p.locator('input[type=date]').nth(1)); await moverPara(p, ate); await ate.fill('2027-12-31'); await pausa(p, 600);
    await clicar(p, V(p.getByRole('button', { name: 'Gerar', exact: true })), 500); await pausa(p, 1500);
    await tenta(p.getByText(/COMBUSTÍVEIS/).filter({ visible: true }).first()); await pausa(p, 1200); await tenta(p.getByText(/30\.000,00/).filter({ visible: true }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula38c-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula38c-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
