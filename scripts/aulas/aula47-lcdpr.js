// Aula 47: LCDPR. Fiscal → Obrigações → LCDPR (2026): prazo, saldo; Cadastro LCDPR: CAEPF fictício 12345678900012 na Fazenda Boa
// Esperança (1 — Individual), contador "Contabilidade Exemplo Ltda" (CNPJ 33.444.555/0001-81, CRC MT-012345/O) → Salvar contador;
// Auditoria (Agropecuária é PJ → fora do LCDPR); Importação; Exportação (sem gerar). Linhas BB/Bradesco da tabela 0050 borradas no próprio DOM (filter: blur).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '9.20,1.54,1.88,1.80,11.78,11.86,6.77,11.83,8.39,9.69').split(',').map(Number);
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
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Carregar certificado A1|Nova certidão/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula47-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;




  const abaL = async re => { await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 400); await clicar(p, p.getByRole('button', { name: re }).filter({ visible: true }).last(), 900); };
  const borra = () => p.evaluate(() => document.querySelectorAll('tr').forEach(tr => { if (/^\s*(BRADESCO|BANCO DO BRASIL)\b/.test(tr.innerText)) tr.style.filter = 'blur(6px)'; }));
  const CT = n => V(p.locator(`xpath=//*[contains(normalize-space(text()),"Contador responsável")]/following::input[${n}]`));
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Obrigações')); await clicar(p, dlg('Obrigações'), 300); });
  await fala(4, async () => { await clicar(p, dlg('LCDPR'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.locator('select').filter({ hasText: '2026' }).first()); await pausa(p, 1500); await tenta(p.getByText(/Prazo de entrega/)); await pausa(p, 1500); await tenta(p.getByText(/Saldo em 01\/01/)); await pausa(p, 1500); await tenta(p.getByText(/Lançamentos baixados no Financeiro com entidade PF/)); });
  await fala(6, async () => { await abaL(/^Cadastro LCDPR\d/); await borra(); ev('cad-ini'); await pausa(p, 800); await tenta(p.getByText(/Registro 0040/)); await pausa(p, 1200);
    await digita(p.getByPlaceholder('14 dígitos').filter({ visible: true }).nth(1), '12345678900012', 300, 80); await p.keyboard.press('Tab'); await pausa(p, 600);
    await tenta(p.locator('select').filter({ hasText: '1 — Individual' }).nth(1)); await pausa(p, 500);
    const sv = p.getByRole('button', { name: 'Salvar', exact: true }).filter({ visible: true }); if (await sv.count()) { await clicar(p, sv.first(), 600); await conf(); } else avisos.push('sem Salvar do imóvel'); await borra(); await shot('caepf'); });
  await fala(7, async () => { await borra(); await tenta(p.getByText(/Contas bancárias \(registro 0050\)/)); await pausa(p, 400);
    await digita(CT(1), 'Contabilidade Exemplo Ltda', 300, 40); await digita(CT(2), '33444555000181', 300, 50); await digita(CT(3), 'MT-012345/O', 300, 50);
    await clicar(p, V(p.getByRole('button', { name: 'Salvar contador' })), 500); await conf(); ev('cad-fim'); await shot('contador'); });
  await fala(8, async () => { await abaL(/^Auditoria/); await pausa(p, 800); await tenta(p.getByText(/Titular do lançamento é PJ/).first()); await pausa(p, 1500); await tenta(p.getByText('Agropecuária Boa Esperança').last()); await pausa(p, 1200); await tenta(p.getByText(/✗ Fora/).last()); await shot('auditoria'); });
  await fala(9, async () => { await abaL(/^Importação/); await pausa(p, 700); await tenta(p.getByText(/Baixar modelo Excel/)); await pausa(p, 1200); await tenta(p.getByText('Colunas esperadas na planilha')); await pausa(p, 1000); await tenta(p.getByRole('button', { name: /Lançamento manual/ })); });
  await fala(10, async () => { await abaL(/^Exportação/); await pausa(p, 700); await tenta(p.getByText('Produtor', { exact: true }).first()); await pausa(p, 900); await tenta(p.getByText(/\.txt \(LCDPR\)/)); await pausa(p, 900); await tenta(p.getByText(/Relatório PDF/)); await pausa(p, 700); await tenta(p.getByText(/Gerar e baixar/)); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula47-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
