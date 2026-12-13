// Aula 42: contrato financeiro (custeio) e endividamento. Financeiro → Complemento Financeiro → Contratos Financeiros →
// + Novo Contrato: "Custeio Soja 2026/2027 — Banco do Brasil", Custeio, Pronamp, cédula EX-40/2026, SAC, Agropecuária Boa Esperança,
// credor BANCO DO BRASIL SA, R$ 1.000.000,00, 15/09/2026, Anual, 8% a.a., contas BB / BB, débito em conta → Salvar e continuar.
// Liberação 15/09/2026 R$ 1.000.000,00 (cria CR); Pagamento: 1 parcela 15/05/2027 anual → Calcular → Salvar Parcelas e Lançar no CP;
// Garantias: hipoteca 1º grau, imóvel rural, matrícula 12.345; Centro de Custo: Soja 26/27 Boa Esperança, 1 — Agricultura, 100%.
// Fecha → lista → Financeiro → Relatórios Financeiros → Endividamento. Excluir o contrato remove o CR/CP gerados.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.24,1.57,2.43,2.12,7.18,9.56,11.89,3.74,11.44,8.49,11.91,13.69,8.59,8.05,10.34,5.54,7.84,5.02').split(',').map(Number);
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
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Contrato Financeiro|Custeio Soja/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const shot = n => p.screenshot({ path: `${SAIDA}/aula42-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIN()); });
  await fala(2, async () => { await clicar(p, FIN(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Complemento Financeiro')); await clicar(p, dlg('Complemento Financeiro'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Contratos Financeiros'), 300); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 1200); await tenta(p.getByText(/Nenhum contrato financeiro/)); await pausa(p, 1500); await tenta(V(p.locator('select').filter({ hasText: 'Tipo: Todos' }))); await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: /Novo Contrato/ })), 600); });
  await fala(6, async () => { await pausa(p, 800); await tenta(m().getByText(/Anexe o PDF da Cédula/)); await pausa(p, 2500); await tenta(m().getByText('Selecionar PDF', { exact: true })); });
  await fala(7, async () => {
    await digita(V(m().getByPlaceholder(/Ex: Custeio Soja/)), 'Custeio Soja 2026/2027 — Banco do Brasil', 300, 45);
    await sel(S('Securitização'), 'Custeio', 300);
    await digita(V(m().getByPlaceholder(/Ex: Obrigatórios/)), 'Pronamp', 300, 70);
    await digita(V(m().getByPlaceholder(/Ex: 12345\/2026/)), 'EX-40/2026', 300, 70);
    await sel(S('SAC Decrescente'), 'SAC Decrescente — Amortização Constante', 300);
  });
  await fala(8, async () => {
    await sel(S('Selecionar produtor'), 'Agropecuária Boa Esperança — 98.765.432/0001-98', 700);
    await sel(S('BANCO DO BRASIL SA'), 'BANCO DO BRASIL SA — 00.000.000/0001-91', 700);
    await tenta(m().getByPlaceholder(/Ex: Banco do Brasil, Bradesco/));
  });
  await fala(9, async () => {
    await digita(V(m().getByPlaceholder('0,00')), '100000000', 300, 80);
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '15092026', 300, 80);
    await sel(S('Semestral'), 'Anual', 500);
    await digita(V(m().getByPlaceholder('Ex: 12,00')), '8,00', 300, 120);
    await pausa(p, 400); await tenta(m().getByPlaceholder('Auto'));
  });
  await fala(10, async () => {
    await sel(S('Onde o banco deposita'), 'BANCO DO BRASIL — BB', 500);
    await sel(S('Onde debitam as parcelas'), 'BANCO DO BRASIL — BB', 500);
    await sel(S('Débito em conta'), 'Débito em conta', 500);
    await shot('principal');
    const sv = V(m().getByRole('button', { name: /Salvar e continuar/ }));
    if (SALVAR) { await clicar(p, sv, 500); await conf(); } else await moverPara(p, sv);
  });
  if (!SALVAR) { await shot('ensaio'); await b.close(); console.log(JSON.stringify({ avisos })); return; }
  await fala(11, async () => {
    await pausa(p, 800); await aba('Liberação');
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '15092026', 300, 80);
    await digita(V(m().getByPlaceholder('0,00')), '100000000', 300, 80);
    await clicar(p, V(m().getByRole('button', { name: /\+ Adicionar/ })), 500); await conf();
    await shot('liberacao');
  });
  await fala(12, async () => {
    await aba('Pagamento');
    const ins = m().locator('input:visible');
    await digita(ins.nth(0), '1', 300, 100);
    await digita(ins.nth(2), '15052027', 300, 80);
    await sel(S('Trimestral'), 'Anual', 600);
    await clicar(p, V(m().getByRole('button', { name: /Calcular Parcelas/ })), 500); await conf();
  });
  await fala(13, async () => {
    await pausa(p, 600); await tenta(m().getByText(/Custo total de juros/)); await pausa(p, 1500); await tenta(m().getByText('TOTAIS'));
    await pausa(p, 1000); await clicar(p, V(m().getByRole('button', { name: /Salvar Parcelas e Lançar no CP/ })), 500); await conf();
    await shot('pagamento');
  });
  // Fala 14 (Garantias) fora: a aba dá erro de banco "matricula_id" (Banco de Dúvidas 77). Volta quando corrigir.
  if (process.env.GARANTIA === '1') {
  await fala(14, async () => {
    await aba('Garantias');
    await sel(S('Alienação Fiduciária'), 'Hipoteca', 500);
    await sel(S('1° Grau'), '1° Grau', 500);
    await sel(S('Imóvel Rural (Matrícula)'), 'Imóvel Rural (Matrícula)', 500);
    await sel(S('Matr. 12.345'), 'Matr. 12.345 — 2400 ha', 500);
    await clicar(p, V(m().getByRole('button', { name: /\+ Adicionar/ })), 500); await conf();
    await shot('garantia');
  });
  }
  await fala(15, async () => {
    await aba('Centro de Custo');
    await sel(S('Safra / Ciclo'), 'Soja — Soja 26/27 Boa Esperança', 500);
    await sel(S('Centro de Custo —'), '1 — Agricultura', 500);
    await tenta(m().getByText(/Total: 100/));
    await clicar(p, V(m().getByRole('button', { name: /Salvar Rateio/ })), 500); await conf();
    await shot('rateio');
  });
  await fala(16, async () => {
    await clicar(p, V(m().getByRole('button', { name: '✕', exact: true })), 800);
    await tenta(p.getByText('Custeio Soja 2026/2027 — Banco do Brasil').first()); await pausa(p, 1200); await tenta(p.getByText(/8,00% a\.a\./).first());
  });
  await fala(17, async () => { await p.mouse.move(700, 300); await clicar(p, FIN(), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios Financeiros'), 300); await pausa(p, 500); await clicar(p, dlg('Endividamento'), 300); await pausa(p, 800); await fecha(); });
  await fala(18, async () => { await pausa(p, 1000); await tenta(p.getByText(/Custeio Soja/).first()); await pausa(p, 1500); await tenta(p.getByText(/2027/).first()); });
  await shot('final');
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula42-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
