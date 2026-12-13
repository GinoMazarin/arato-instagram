// Aula 43: seguros e consórcios. Financeiro → Complemento Financeiro → Seguros / Apólices → + Nova Apólice: Agropecuária Boa Esperança,
// apólice 100.000.123-4, Seguradora Exemplo S.A. (fornecedor fictício, CNPJ 11.444.777/0001-61), Máquinas/Equip., Corretora Exemplo,
// vigência 01/12/2026–30/11/2027, bem Trator 01 (TR01), importância R$ 450.000,00, prêmio R$ 9.000,00 em 3× mensais → Salvar Apólice.
// Consórcios → + Novo Consórcio: Consórcio Exemplo, cota 0123, grupo 0042, Máquina "Colheitadeira — carta de crédito", crédito R$ 800.000,00,
// taxa adm 16%, fundo de reserva 2%, 100 parcelas desde 10/01/2027, A contemplar, Agropecuária Boa Esperança → Salvar → Plano de parcelas → Confirmar e lançar no CP.
// Excluir: Editar → 🗑 Excluir apólice / Excluir consórcio (apaga os CPs em aberto).
// A lista de seguradoras (fornecedores reais) aparece um instante ao abrir o filtro: borrar entre eventos dd-abre e dd-filtrado.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '6.50,1.57,2.43,2.27,6.24,4.26,8.05,10.63,10.37,9.82,6.24,5.88,6.30,2.04,10.34,14.76,11.31,7.44,5.67').split(',').map(Number);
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
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Nova Apólice|Novo Consórcio/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula43-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;


  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Complemento Financeiro')); await clicar(p, dlg('Complemento Financeiro'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Seguros / Apólices'), 300); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 800); for (const a of ['Prêmios Pendentes', 'Sinistros', 'Apólices']) { await tenta(p.getByText(a, { exact: true })); await pausa(p, 700); } await clicar(p, V(p.getByRole('button', { name: /Nova Apólice/ })), 600); });
  await fala(6, async () => {
    await clicar(p, V(m().getByText('— Selecionar —')), 600); await clicar(p, V(m().getByText('Agropecuária Boa Esperança', { exact: true })), 500);
    await digita(V(m().getByPlaceholder('000.000.000-0')), '100.000.123-4', 300, 80);
  });
  await fala(7, async () => {
    await pausa(p, 300); ev('dd-abre'); await clicar(p, V(m().getByText('— Selecionar —')), 200);
    await V(p.getByPlaceholder(/Filtrar/)).pressSequentially('Seguradora', { delay: 60 }); ev('dd-filtrado'); await pausa(p, 800);
    await clicar(p, V(m().getByText('Seguradora Exemplo S.A.', { exact: true })), 500);
    await tenta(m().getByRole('button', { name: /\+ Cadastrar/ }));
  });
  await fala(8, async () => {
    await sel(S('Máquinas/Equip.'), 'Máquinas/Equip.', 500);
    await digita(L('Corretora'), 'Corretora Exemplo', 300, 60);
    await digita(V(m().getByPlaceholder('dd/mm/aaaa').nth(0)), '01122026', 300, 80);
    await digita(m().getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '30112027', 300, 80);
  });
  await fala(9, async () => {
    await clicar(p, V(m().getByText('Cobertura / Bem', { exact: true })), 800);
    await sel(V(m().locator('select')), 'Trator 01 — Exemplo TX 200 (2022)', 700);
    await digita(V(m().getByPlaceholder('0,00')), '45000000', 300, 80);
  });
  await fala(10, async () => {
    await clicar(p, V(m().getByText('Financeiro', { exact: true })), 800);
    await digita(V(m().getByPlaceholder('0,00')), '900000', 300, 90);
    await clicar(p, V(m().getByText('Parcelado', { exact: true })), 500);
    await digita(V(m().locator('input[type=number]')), '3', 300, 100);
    await tenta(m().locator('select').filter({ visible: true }).first());
    await clicar(p, V(m().getByRole('button', { name: /^Gerar$/ })), 600);
  });
  await fala(11, async () => {
    await pausa(p, 600); await tenta(m().getByText('Total', { exact: true })); await pausa(p, 1200); await shot('premio');
    const sv = V(m().getByRole('button', { name: /Salvar Apólice/ }));
    if (SALVAR) { await clicar(p, sv, 500); await conf(); } else await moverPara(p, sv);
  });
  if (!SALVAR) { await b.close(); console.log(JSON.stringify({ avisos })); return; }
  await fala(12, async () => { await m().waitFor({ state: 'hidden', timeout: 12000 }).catch(() => avisos.push('modal apólice não fechou')); await pausa(p, 600); await tenta(p.getByText('100.000.123-4').first()); await pausa(p, 1000); await clicar(p, V(p.getByText('Prêmios Pendentes', { exact: true })), 800); await shot('pendentes'); });
  await fala(13, async () => { await p.mouse.move(700, 300); await clicar(p, FIN(), 300); await pausa(p, 500); await clicar(p, dlg('Complemento Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Consórcios'), 300); await pausa(p, 800); await fecha(); });
  await fala(14, async () => { await clicar(p, V(p.getByRole('button', { name: /Novo Consórcio/ })), 600); });
  await fala(15, async () => {
    await tenta(S('Não vinculada'));
    await digita(V(m().getByPlaceholder('Ex.: BB Consórcios, Porto Seguro…')), 'Consórcio Exemplo', 300, 60);
    await digita(V(m().getByPlaceholder('000001')), '0123', 300, 90);
    await digita(V(m().getByPlaceholder('Ex.: 0042')), '0042', 300, 90);
  });
  await fala(16, async () => {
    await sel(S('Caminhão'), 'Máquina', 500);
    await digita(V(m().getByPlaceholder(/Ex.: John Deere/)), 'Colheitadeira — carta de crédito', 300, 45);
    await digita(V(m().getByPlaceholder('0,00')), '80000000', 300, 80);
    await digita(V(m().getByPlaceholder('Ex.: 18')), '16', 300, 100);
    await digita(V(m().getByPlaceholder('Ex.: 2')), '2', 300, 100);
    await pausa(p, 500); await tenta(m().getByText('Total a Pagar (R$)'));
  });
  await fala(17, async () => {
    await digita(V(m().getByPlaceholder('0', { exact: true })), '100', 300, 100);
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '10012027', 300, 80);
    await sel(S('A contemplar'), 'A contemplar', 400);
    await sel(S('— Selecione —'), 'Agropecuária Boa Esperança — 98.765.432/0001-98', 500);
    await shot('consorcio');
    await clicar(p, V(m().getByRole('button', { name: 'Salvar', exact: true })), 500); await conf();
  });
  await fala(18, async () => {
    const pl = p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Plano de parcelas' }).last();
    await pl.waitFor({ timeout: 10000 }).catch(() => avisos.push('sem plano de parcelas'));
    await pausa(p, 800); await tenta(pl.getByText('Vencimento', { exact: true })); await pausa(p, 1200); await tenta(pl.getByText(/Soma das parcelas/));
    await pausa(p, 800); await clicar(p, V(pl.getByRole('button', { name: /Confirmar e lançar no CP/ })), 500); await conf();
    await pl.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => avisos.push('plano não fechou'));
  });
  await fala(19, async () => { await pausa(p, 800); await tenta(p.getByText(/Consórcio Exemplo/).first()); await pausa(p, 1200); await clicar(p, V(p.getByText('Próximas Parcelas', { exact: true })), 800); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula43-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
