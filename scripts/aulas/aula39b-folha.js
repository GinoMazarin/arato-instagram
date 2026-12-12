// Aula 39, parte B: folha de pagamento de Dez/2026. Financeiro → Contas a Pagar / Receber → Folha de Pagamento →
// empregador Agropecuária Boa Esperança → + Nova Folha (competência 12/2026, pagamento 05/01/2027, gerar encargos) → Salvar Folha.
// Funcionários fictícios: João Exemplo da Silva (Aula 13) e Maria Exemplo Souza (parte A). Gravar com LANG=pt_BR.UTF-8.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '1.57,3.00,2.06,4.21,10.68,7.34,9.01,1.93,7').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await p.mouse.move(800, 420); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await clicar(p, FIN(), 400); });
  await fala(2, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(3, async () => { await clicar(p, dlg('Folha de Pagamento'), 400); });
  await fala(4, async () => { await pausa(p, 800); await fecha(); await escolher(p, V(p.locator('select').filter({ hasText: 'Todos os empregadores' })), { label: 'Agropecuária Boa Esperança' }, 600); await tenta(p.locator('input[type=month]').first()); await pausa(p, 400); await clicar(p, V(p.getByRole('button', { name: /Nova Folha/ })), 500); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.getByText(/^Folha — /).first()); await pausa(p, 800); await tenta(p.getByText('Maria Exemplo Souza', { exact: true }).last()); await pausa(p, 1500); await tenta(p.getByText(/R\$ 3\.450,59/).first()); await pausa(p, 1200); await tenta(p.getByText('DATA DE PAGAMENTO (VENCIMENTO)').first()); });
  await fala(6, async () => { await tenta(p.getByText('Gerar encargos da folha no Contas a Pagar (FGTS e INSS patronal)').first()); });
  await fala(7, async () => { await tenta(p.getByRole('button', { name: /Gratificação/ }).last()); await pausa(p, 1500); await tenta(p.getByPlaceholder('50%').last()); await pausa(p, 1500); await tenta(p.getByPlaceholder('Observação').last()); await pausa(p, 1200); await tenta(p.getByText(/R\$ 3\.450,59/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula39b-folha.png` });
  await fala(8, async () => { await clicar(p, V(p.getByRole('button', { name: 'Salvar Folha' })), 500); await conf(); await pausa(p, 1000); });
  await fala(9, async () => { await pausa(p, 1500); await p.screenshot({ path: `${SAIDA}/aula39b-apos.png` }); });
  await p.screenshot({ path: `${SAIDA}/aula39b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
