// Aula 39g, parte B: folha da empresa. Financeiro → Contas a Pagar / Receber → Folha de Pagamento → + Nova Folha: competência 12/2026,
// empregador Transportes Boa Esperança (Pedro Motorista Exemplo, parte A), pagamento 05/01/2027, gerar encargos → Salvar Folha →
// na lista, Fechar Folha → Confirmar. SALVAR=0 não salva. Locução audio39g2 (f2-f4 da Aula 39b). A aba Resumo ficou de fora: soma funcionários de outro empregador (item 109).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '2.04,1.57,3.00,2.06,10.37,8.70,10.42,2.30,11.18').split(',').map(Number);
const SALVAR = process.env.SALVAR !== '0';
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const linha = () => V(p.locator('tr').filter({ hasText: 'Transportes Boa Esperança' }));
  const okc = async () => { const c = p.getByRole('button', { name: /^(Confirmar|Fechar Folha|Fechar)$/ }).filter({ visible: true }); await pausa(p, 700); const ov = p.locator('[data-arato-overlay="true"]').filter({ visible: true }).last(); if (await ov.count()) { const b2 = V(ov.getByRole('button', { name: /^(Confirmar|Fechar Folha|Fechar)$/ })); if (await b2.count()) { await moverPara(p, b2); await b2.click({ force: true }); await pausa(p, 1500); } } };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Contas a Pagar / Receber'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Folha de Pagamento'), 400); });
  await fala(5, async () => { await pausa(p, 800); await fecha(); await clicar(p, V(p.getByRole('button', { name: /Nova Folha/ })), 500); await pausa(p, 1200); await tenta(p.getByPlaceholder('mm/aaaa').nth(2)); await pausa(p, 1000); await escolher(p, V(p.locator('select').filter({ hasText: '— escolha o empregador —' })), { label: 'Transportes Boa Esperança (1)' }, 1200); });
  await fala(6, async () => { await tenta(p.locator('input[value="05/01/2027"]').first()); await pausa(p, 2000); await tenta(p.getByText('Gerar encargos da folha no Contas a Pagar (FGTS e INSS patronal)').first()); });
  await fala(7, async () => { await tenta(p.getByText('Pedro Motorista Exemplo').last()); await pausa(p, 1500); await tenta(p.getByText(/R\$ 277,41/).last()); await pausa(p, 2000); await tenta(p.getByText(/R\$ 2\.922,59/).last()); });
  await p.screenshot({ path: `${SAIDA}/aula39g2-folha.png` });
  await fala(8, async () => { if (SALVAR) { await clicar(p, V(p.getByRole('button', { name: 'Salvar Folha' })), 400); await conf(); } });
  await fala(9, async () => { await pausa(p, 1500); await tenta(linha().getByText('Rascunho')); await pausa(p, 1200); await tenta(linha().locator('td').nth(3)); await pausa(p, 1200); await tenta(linha().locator('td').nth(5)); await pausa(p, 800);
    if (SALVAR) { await clicar(p, V(linha().getByRole('button', { name: 'Fechar Folha' })), 600); await okc(); } await pausa(p, 1000); await tenta(linha().locator('td').nth(6)); });
  await p.screenshot({ path: `${SAIDA}/aula39g2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula39g2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
