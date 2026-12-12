// Aula 36, parte B: baixa da parcela 1/2 do boleto de armazenagem (Armazém Geral Exemplo, R$ 2.400,00).
// Antes de inicioUtil (cortado): abre Contas a Pagar e aplica o filtro Produtor = Agropecuária Boa Esperança.
// Parcela 1/2 → Detalhes → Baixar → "Vincular Nota Fiscal à Baixa" → Baixar sem NF → valor, data, Boleto, Conta Caixa
// → Confirmar Baixa. Locução audio36b (falas 13, 14, 15–17 da parte A renumeradas).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '4.62,3.40,8.20,10.92,2.01,6.53').split(',').map(Number);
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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const sel = async (loc, v, d = 600) => { await escolher(p, loc, v, d); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar (ação|baixa)/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/financeiro/pagar', { waitUntil: 'networkidle' }); await pausa(p, 3000);
  await V(p.locator('div:has(> label:text-is("Produtor")) [data-arato-filter-select] button')).click(); await pausa(p, 500);
  await V(p.locator('label').filter({ hasText: /^Agropecuária Boa Esperança$/ })).click(); await pausa(p, 300);
  await p.mouse.click(400, 160); await pausa(p, 300);
  await V(p.getByRole('button', { name: /Atualizar/ })).click(); await pausa(p, 2000); await p.mouse.move(900, 700); await pausa(p, 500);
  const inicioUtil = (Date.now() - t0) / 1000;
  const parc = n => V(p.getByText(n === 1 ? '64088' : '64089', { exact: true }));

  await fala(1, async () => { await tenta(parc(2)); await pausa(p, 1200); await clicar(p, parc(1), 800); });
  await fala(2, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Baixar/ })), 600); });
  await fala(3, async () => { await pausa(p, 1000); await tenta(p.getByPlaceholder(/Buscar por nº NF/)); await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: 'Baixar sem NF' })), 1000); });
  await fala(4, async () => { await pausa(p, 1000); const B = V(p.locator('[role=dialog], dialog[open], [data-arato-overlay="true"]').filter({ hasText: 'Baixar Lançamento' }));
    const I = i => B.locator('input,select').filter({ visible: true }).nth(i);
    await tenta(I(3)); await pausa(p, 1200); await tenta(I(4)); await pausa(p, 800);
    await sel(I(6), { label: 'Boleto' }, 600); await sel(I(7), { label: 'Conta Caixa' }, 600);
    await tenta(I(0)); await pausa(p, 700); await tenta(B.getByText(/Anexar arquivo/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula36b-baixa.png` });
  await fala(5, async () => { await clicar(p, V(p.getByRole('button', { name: 'Confirmar Baixa' })), 500); await conf(); await pausa(p, 1500); });
  await fala(6, async () => { await pausa(p, 800); await tenta(parc(1)); await pausa(p, 2000); await tenta(parc(2)); });
  await p.screenshot({ path: `${SAIDA}/aula36b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula36b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
